
export const PCPS_BASE_URL = import.meta.env.VITE_PCPS_BASE_URL ?? 'https://edusysapi.lbef.info';

// Evolve Passport (evolveapi.lbef.info). The website only uses its public, no-sign-in routes:
// GET /public/events/calendar (Evolve events on /events beside Edusys) and
// GET /public/certificates/:code (certificate check on /verification).
export const EVOLVE_API_URL: string = import.meta.env.VITE_EVOLVE_API_URL ?? 'https://evolveapi.lbef.info/api/v1';
export const EVOLVE_CALENDAR_CACHE_KEY = 'evolve_calendar';
export const EVOLVE_CERTIFICATE_CACHE_KEY = 'evolve_certificate';

// The visitor register lives on the PHP edusys API, not the Node server the
// rest of the CMS talks to. Its routes all hang off /api, and the photos it
// stores are plain relative paths (uploads/visitor/<file>.jpg) served by the
// same host — hence the two constants rather than one.
export const VISITOR_BASE_URL = `https://edusysapi.lbef.info`;
export const VISITOR_IMAGE_URL = 'https://edusysapi.lbef.info';

// Ships in public/ and so lands beside index.html in the cPanel docroot, the
// same way blog-seo.php does. Not a route on either API: sms.sociair.com sends
// no CORS headers and the Sociair token is billable, so neither the call nor
// the credential can live in the browser. See public/api/send-pass-sms.php.
export const PASS_SMS_URL = '/api/send-pass-sms.php';

export const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://lbef-server.lbef.org/api';
export const IMAGE_URL = import.meta.env.VITE_IMAGE_URL ?? 'https://lbef-server.lbef.org';
export const APP_URL = import.meta.env.VITE_APP_URL ?? 'https://www.lbef.org';

export const PAGE_LIMIT = 10;
export const PAGE_LIMIT_OPTIONS = [10, 25, 50, 100];
export const LOGIN_CACHE_KEY = 'login';
export const FAQ_CACHE_KEY = 'faq';

export const COURSE_CAT_CACHE_KEY = 'course-category';
export const SHIFT_CACHE_KEY = 'shift';
export const SHIFT_NAME_CACHE_KEY = 'shift_name';
export const CLASS_TIMING_CACHE_KEY = 'class_timing';
export const CLASS_TIMING_NAME_CACHE_KEY = 'class_timing_name';
export const HERO_SECTION_CACHE_KEY = 'hero-image';
export const BLOG_CACHE_KEY = "blogs";
export const PAGE_SEO_CACHE_KEY = "page_seo";
export const PAGE_SEO_LOOKUP_CACHE_KEY = "page_seo_lookup";
export const USER_CACHE_KEY = 'users';
export const ALUMNI_CACHE_KEY = 'alumni';
export const ALUMNI_FORM_CACHE_KEY = 'alumniform';

export const INTAKE_CACHE_KEY = 'intake';
export const PLANNEER_CACHE_KEY = 'planner';

export const ALL_PLANNEER_CACHE_KEY = 'planner';

export const PLANNER_YEAR = 'year';
export const PLANNER_YEAR_PAG = 'year_pag';

export const FEE_PLANNEER_CACHE_KEY = 'feeplanner';
export const ALL_FEE_PLANNEER_CACHE_KEY = 'feechild';

export const FEEPLANNER_YEAR = 'feeyear';
export const FEEPLANNER_YEAR_PAG = 'feeyear_pag';

export const CONTACT_CACHE_KEY = 'contact';
export const PLANNER_COURSE_CACHE_KEY = 'planner_course';

export const ACHIVEMENT_CACHE_KEY = 'achivement';
export const RECOGNITION_CACHE_KEY = 'recognition';
export const DOWNLOAD_CACHE_KEY = 'downloads';
export const HOLIDAY_CACHE_KEY = 'holiday';
export const GALLERY_CACHE_KEY = 'gallery';
export const COURSE_CAT_DET_CACHE_KEY = 'gallery';

export const GALLERY_TYPE_CACHE_KEY = 'gallery_type';

export const CONNECT_CACHE_KEY = 'connect';
export const COURSE_CACHE_KEY = 'courses';
export const DEPT_CACHE_KEY = 'dept';
export const DEPT_NAME_CACHE_KEY = 'dept_name';

export const DOCUMENT_CACHE_KEY = 'docs';
export const JOURNAL_CACHE_KEY = 'journal';
export const JOURNAL_ISSUE_CACHE_KEY = 'j_isue';
export const JOURNAL_DETIALS_CACHE_KEY = 'journal_details';
export const EDITORIAL_CACHE_KEY = 'editorial';

export const COURSE_NAME_CACHE_KEY = 'courses';
export const TEAM_CACHE_KEY = 'team';
export const CLUB_CACHE_KEY = 'club';
export const CLUB_NAME_CACHE_KEY = 'club_name';
export const CLUB_MEMBER_CACHE_KEY = 'club_member';
export const PUBLIC_CLUB_CACHE_KEY = 'public_club';
export const DEPT_TEAM_CACHE_KEY = 'team';
export const NOTICE_CACHE_KEY = 'notice';
export const NOTICE_TYPE_CACHE_KEY = 'notice_type';
export const NOTICE_TYPE_NAME_CACHE_KEY = 'notice_type_name';
export const NEWS_CACHE_KEY = 'news';
export const VACANCY_CACHE_KEY = 'vacancy';
export const APPLICANT_CACHE_KEY = 'applicant';
export const COURSE_REGISTRATION_CACHE_KEY = 'course-registration';
export const POPUP_CACHE_KEY = 'popup';
export const VISITOR_CACHE_KEY = 'visitor';
export const VISITOR_TODAY_CACHE_KEY = 'visitor_today';
export const VISITOR_PASS_CACHE_KEY = 'visitor_pass';






