import { useEffect, useRef, useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearchParams } from "react-router-dom";
import { BadgeCheck, Ban, Loader2, RefreshCw, Search, SearchX } from "lucide-react";
import { EVOLVE_API_URL, EVOLVE_CERTIFICATE_CACHE_KEY } from "../../../constants";

interface CertificateVerification {
  certificateNo: string;
  issuedAt: string;
  student: { name: string; passportNo: string; programme: string | null; batch: string | null };
  event: { title: string; startAt: string; endAt: string; category: string };
  role: string;
  status: "VALID" | "REVOKED";
}

/** Accepts the certificate number, or the full link from the certificate's QR code. */
const parseCode = (text: string): string | null => {
  const t = text.trim();
  const code = t.match(/\/verify\/c\/([A-Za-z0-9-]+)\/?(?:[?#].*)?$/)?.[1] ?? t;
  return /^EVC-\d{4}-\d{1,12}-[0-9A-F]{6}$/i.test(code) ? code.toUpperCase() : null;
};

/** null = the server checked and no such certificate exists; anything else that fails throws */
const fetchCertificate = async (code: string): Promise<CertificateVerification | null> => {
  const res = await fetch(`${EVOLVE_API_URL}/public/certificates/${encodeURIComponent(code)}`);
  if (res.status === 404) return null;
  if (res.status === 429) throw new Error("Too many checks. Please try again in a minute.");
  if (!res.ok) throw new Error("The certificate could not be checked right now. Please try again.");
  return (await res.json()).data;
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kathmandu" });

const fmtRange = (from: string, to: string) => (fmt(from) === fmt(to) ? fmt(from) : `${fmt(from)} – ${fmt(to)}`);

const VerifyCertificate = () => {
  // kept in the URL (?certificate=EVC-…) so a result can be linked to or refreshed
  const [params, setParams] = useSearchParams();
  const linked = params.get("certificate") ?? "";
  const code = parseCode(linked);
  const [input, setInput] = useState(linked);
  const [invalid, setInvalid] = useState(!!linked && !code);

  // the "Verify Certificate" menu item links to /verification#certificate
  const section = useRef<HTMLElement>(null);
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash === "#certificate") section.current?.scrollIntoView();
  }, [hash, key]);

  const { data, error, isFetching, refetch } = useQuery({
    queryKey: [EVOLVE_CERTIFICATE_CACHE_KEY, code],
    queryFn: () => fetchCertificate(code!),
    enabled: !!code,
    staleTime: 60 * 1000,
    refetchInterval: false,
    retry: false,
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = parseCode(input);
    setInvalid(!next);
    if (!next) return;
    if (next === code) refetch();
    else setParams({ certificate: next }, { replace: true, preventScrollReset: true });
  };

  const revoked = data?.status === "REVOKED";

  return (
    <section ref={section} id="certificate" className="mb-14 scroll-mt-36 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:p-8">
      <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Verify an event certificate</h2>
      <p className="mt-2 text-gray-600">
        Enter the certificate number printed under the QR code, or paste the link from the QR code.
      </p>

      <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          onChange={(e) => { setInput(e.target.value); setInvalid(false); }}
          aria-label="Certificate number"
          aria-invalid={invalid}
          aria-describedby={invalid ? "certificate-error" : undefined}
          placeholder="EVC-2026-000514-3F9A2C"
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 font-mono text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
        <button
          type="submit"
          disabled={isFetching || !input.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isFetching ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
          {isFetching ? "Checking…" : "Verify"}
        </button>
      </form>

      {invalid && (
        <p id="certificate-error" role="alert" className="mt-3 text-sm text-red-700">
          That isn’t a certificate number. It should look like EVC-2026-000514-3F9A2C.
        </p>
      )}

      <div aria-live="polite">
        {!invalid && !isFetching && code && (
          error ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-100 p-5">
              <p className="text-gray-700">
                {error instanceof TypeError ? "Couldn’t reach the verification service. Check your connection and try again." : error.message}
              </p>
              <button type="button" onClick={() => refetch()} className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline">
                <RefreshCw className="h-4 w-4" /> Try again
              </button>
            </div>
          ) : data === null ? (
            <div className="mt-6 flex items-start gap-4 rounded-xl bg-red-50 p-5 ring-1 ring-red-200">
              <SearchX className="h-7 w-7 shrink-0 text-red-600" />
              <div>
                <h3 className="font-bold text-gray-900">Certificate not found</h3>
                <p className="mt-1 text-gray-700">
                  No LBEF certificate matches <span className="font-mono">{code}</span>. Check for typing mistakes; otherwise it may not be genuine.
                </p>
              </div>
            </div>
          ) : data ? (
            <div className={`mt-6 rounded-xl p-5 ring-1 ${revoked ? "bg-amber-50 ring-amber-300" : "bg-emerald-50 ring-emerald-300"}`}>
              <div className="flex items-start gap-4">
                {revoked ? <Ban className="h-7 w-7 shrink-0 text-amber-700" /> : <BadgeCheck className="h-7 w-7 shrink-0 text-emerald-700" />}
                <div>
                  <h3 className="font-bold text-gray-900">{revoked ? "Certificate revoked" : "Genuine LBEF certificate"}</h3>
                  <p className="mt-1 text-gray-700">
                    {revoked
                      ? "LBEF issued this certificate but later withdrew it. It is no longer valid."
                      : "Check that these details match the certificate you were given."}
                  </p>
                </div>
              </div>
              <dl className="mt-5 grid gap-x-8 gap-y-4 border-t border-black/10 pt-5 sm:grid-cols-2">
                {[
                  ["Name", data.student.name],
                  ["Event", data.event.title],
                  ["Event date", fmtRange(data.event.startAt, data.event.endAt)],
                  ["Category", data.event.category],
                  ["Role", data.role],
                  ["Issued on", fmt(data.issuedAt)],
                  ["Certificate no.", data.certificateNo],
                  ["Passport no.", data.student.passportNo],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <dt className="text-sm text-gray-600">{label}</dt>
                    <dd className="wrap-break-word font-semibold text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null
        )}
      </div>
    </section>
  );
};

export default VerifyCertificate;
