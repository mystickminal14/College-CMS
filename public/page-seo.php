<?php
/**
 * Sends index.html with the correct tags and page text for the requested URL,
 * so crawlers that do not run JS still see them. Routed from .htaccess for
 * every website page. The API decides the tags (admin SEO section first, then
 * page defaults) and whether the URL is a real page; a fake URL gets a 404.
 *
 * The text comes from seo-content/, saved at build time by
 * scripts/snapshot-pages.mjs. Blog posts are read from the API instead, so a
 * new or edited post needs no rebuild.
 *
 * Same HTML for people and bots. If the API is down the last good answer is
 * used, then plain index.html, so a failure never takes a page down.
 */

$API_BASE  = getenv('SEO_API_BASE') ?: 'https://lbef-server.lbef.org/api';
$CACHE_TTL = 60; // Seconds before an admin edit shows up.

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = rtrim($path, '/') ?: '/';

$html = file_get_contents(__DIR__ . '/index.html');

function fetch_data($url) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 1,
        CURLOPT_TIMEOUT        => 2,
        CURLOPT_HTTPHEADER     => ['Accept: application/json'],
    ]);
    $body = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if ($body === false || $code !== 200) return null;
    $json = json_decode($body, true);
    return $json['data'] ?? null;
}

function load_seo($path, $apiBase, $ttl) {
    $dir  = __DIR__ . '/.seo-cache';
    $file = $dir . '/' . sha1($path) . '.json';

    if (is_file($file) && time() - filemtime($file) < $ttl) {
        $cached = json_decode((string) file_get_contents($file), true);
        if ($cached) return $cached;
    }

    $seo = fetch_data($apiBase . '/page-seo/lookup?path=' . rawurlencode($path));

    if (!isset($seo['found'])) {
        $stale = is_file($file) ? json_decode((string) file_get_contents($file), true) : null;
        return $stale ?: null;
    }

    // Fake URLs are not cached, or a crawl of bad links would fill the disk.
    if ($seo['found']) {
        if (!is_dir($dir)) @mkdir($dir, 0755, true);
        @file_put_contents($file, json_encode($seo), LOCK_EX);
    }
    return $seo;
}

// The published post at /blogs/:slug, cached like the tags above.
function load_blog($slug, $apiBase, $ttl) {
    $dir  = __DIR__ . '/.seo-cache';
    $file = $dir . '/' . sha1('/blogs/' . $slug) . '.blog.json';
    $old  = is_file($file) ? json_decode((string) file_get_contents($file), true) : null;

    if ($old && time() - filemtime($file) < $ttl) return $old;

    $blog = fetch_data($apiBase . '/blogs/slug/' . rawurlencode($slug));
    if (!$blog) return $old;
    if (($blog['status'] ?? '') !== 'PUBLISHED') {
        @unlink($file);
        return null;
    }
    if (!is_dir($dir)) @mkdir($dir, 0755, true);
    @file_put_contents($file, json_encode($blog), LOCK_EX);
    return $blog;
}

// Keeps text formatting and links only: no scripts, images, styles or attributes.
function plain_html($html) {
    $tags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'a', 'strong', 'b', 'em', 'i',
             'blockquote', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'br'];
    $html = preg_replace('/<(script|style|iframe|svg)\b.*?<\/\1\s*>/is', '', (string) $html);
    return preg_replace_callback('/<(\/?)([a-z][a-z0-9]*)\b([^>]*)>?/i', function ($m) use ($tags) {
        $tag = strtolower($m[2]);
        if (!in_array($tag, $tags, true)) return '';
        if ($tag === 'h1') $tag = 'h2';
        $href = '';
        if ($tag === 'a' && !$m[1] && preg_match('/\bhref\s*=\s*["\']((?:https?:\/\/|\/|mailto:|tel:)[^"\'<>]*)["\']/i', $m[3], $h)) {
            $href = ' href="' . $h[1] . '"';
        }
        return '<' . $m[1] . $tag . $href . '>';
    }, $html);
}

function blog_html($blog, $e) {
    $html = '<h2>' . $e($blog['title'] ?? '') . '</h2>';
    if (!empty($blog['publishDate'])) {
        $html .= '<p>Published ' . date('F j, Y', strtotime($blog['publishDate'])) . ' by LBEF College</p>';
    }
    $html .= plain_html($blog['content'] ?? '');
    if (!empty($blog['faqs']) && is_array($blog['faqs'])) {
        $html .= '<h2>Frequently Asked Questions</h2>';
        foreach ($blog['faqs'] as $faq) {
            $html .= '<h3>' . $e($faq['question'] ?? '') . '</h3><p>' . $e($faq['answer'] ?? '') . '</p>';
        }
    }
    return $html . '<p><a href="/media/blogs">More articles from LBEF College</a></p>';
}

$e = function ($value) { return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8'); };

$pageFile = __DIR__ . '/seo-content/' . sha1($path) . '.json';
$page     = is_file($pageFile) ? json_decode((string) file_get_contents($pageFile), true) : null;

$seo = load_seo($path, $API_BASE, $CACHE_TTL);

// Use the tags saved at build time when the API is down, or for a new page that
// is on the website but not in the API's page list yet.
if (is_array($page) && (!$seo || (!$seo['found'] && !$page['inApi']))) {
    $seo = [
        'path'        => $path,
        'found'       => true,
        'title'       => $page['title'],
        'description' => $page['description'],
        'image'       => ($page['image'] ?? '') ?: 'https://www.lbef.org/og-default.jpg',
        'canonical'   => 'https://www.lbef.org' . $path,
        'ogType'      => 'website',
    ];
}

if ($seo && !$seo['found']) {
    http_response_code(404);
    header('Cache-Control: no-store');
} else {
    header('Cache-Control: public, max-age=60');
}

if ($seo && $seo['found']) {
    $tag = function ($attr, $name, $value) use ($e) {
        return '<meta data-server-seo ' . $attr . '="' . $name . '" content="' . $e($value) . '" />';
    };

    // Replace the defaults from index.html rather than adding a second copy.
    $html = preg_replace('/<title\b[^>]*>.*?<\/title>\s*/is', '', $html, 1);
    $html = preg_replace('/<meta\b[^>]*\bname=["\']description["\'][^>]*>\s*/is', '', $html, 1);

    $inject = '<title data-server-seo>' . $e($seo['title']) . '</title>'
        . $tag('name', 'description', $seo['description'])
        . '<link data-server-seo rel="canonical" href="' . $e($seo['canonical']) . '" />'
        . $tag('property', 'og:site_name', 'LBEF College')
        . $tag('property', 'og:type', $seo['ogType'])
        . $tag('property', 'og:locale', 'en_US')
        . $tag('property', 'og:title', $seo['title'])
        . $tag('property', 'og:description', $seo['description'])
        . $tag('property', 'og:url', $seo['canonical'])
        . $tag('property', 'og:image', $seo['image'])
        . $tag('name', 'twitter:card', 'summary_large_image')
        . $tag('name', 'twitter:title', $seo['title'])
        . $tag('name', 'twitter:description', $seo['description'])
        . $tag('name', 'twitter:image', $seo['image'])
        // Lets React use these values without calling the API again.
        . '<script data-server-seo>window.__SEO__='
        . json_encode($seo, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES)
        . ';</script>';

    // Structured data (college, courses, contacts); React adds its own later.
    foreach ($page['schemas'] ?? [] as $schema) {
        $inject .= '<script data-server-seo type="application/ld+json">' . $schema . '</script>';
    }

    $html = str_ireplace('</head>', $inject . '</head>', $html);

    $content = $page['html'] ?? '';
    if (preg_match('#^/blogs/([^/]+)$#', $path, $match)) {
        $blog = load_blog(rawurldecode($match[1]), $API_BASE, $CACHE_TTL);
        if ($blog) $content = blog_html($blog, $e);
    }

    // First screen, visible until React loads: title and description, then the page text.
    $boot = [
        'title'       => $e(trim(explode('|', (string) $seo['title'])[0])),
        'description' => $e($seo['description']),
        'content'     => $content === '' ? '' : '<div class="boot-text">' . $content . '</div>',
    ];
    foreach ($boot as $name => $markup) {
        if ($markup === '') continue;
        $html = preg_replace_callback(
            "/<!--boot:$name-->.*?<!--\\/boot:$name-->/s",
            function () use ($markup) { return $markup; },
            $html,
            1
        );
    }
}

header('Content-Type: text/html; charset=utf-8');
echo $html;
