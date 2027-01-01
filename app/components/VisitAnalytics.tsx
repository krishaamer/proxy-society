"use client";

import { useEffect, useSyncExternalStore } from "react";

// @haam/analytics 1.0.0 · vendored from haam-microsite/packages/analytics.
// An opt-out only. This cookie never confers access or grants consent.
function haamInternalTraffic() {
  if (typeof document === "undefined") return false;
  try {
    const flags = (document.cookie || "").split(/;\s*/);
    if (flags.includes("__Secure-haam_internal=agent")) return true;
    return flags.includes("__Secure-haam_internal=owner") &&
      !flags.includes("__Secure-haam_test=1");
  } catch { return true; }
}

// Only a deliberate, confirmed visit to the settings fragment changes this host.
if (typeof window !== "undefined" && window.top === window &&
    window.location.hash === "#haam-analytics-settings" && window.location.protocol === "https:") {
  const active = haamInternalTraffic();
  const action = active ? "Remove the owner exclusion" : "Exclude this browser from analytics";
  if (window.confirm(action + " on " + window.location.hostname + "? Analytics consent stays unchanged.")) {
    document.cookie = "__Secure-haam_internal=owner; Path=/; Secure; SameSite=Lax; Max-Age=" + (active ? 0 : 31536000);
    window.alert(haamInternalTraffic() === active ? "Setting unchanged. Check cookie permissions or agent settings." :
      active ? "Owner exclusion removed." : "This browser is excluded.");
  }
  window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
}

// Match the opt-in preference shared by HAAM's public project homepages.
const preferenceKey = "haam-project-analytics-consent-v2";
const measurement = "G-2JS9WPRSJB";
const hosts = ["www.proxysociety.org"];
const paths = ["/","/et","/zh-tw","/ar","/bg","/cs","/da","/de","/el","/es-419","/es","/fi","/fr","/ga","/hi","/hr","/hu","/id","/it","/ja","/ko","/lt","/lv","/mt","/nb","/nl","/pl","/pt-br","/pt","/ro","/ru","/sk","/sl","/sv","/tr","/uk","/vi","/zh-cn"];
const project = "Proxy Society";

const copyByLanguage: Record<string, string[]> = {
    en: ["Analytics preferences", "Allow Google Analytics + Vercel to measure visits to this site?", "Allow", "Decline", "Allowed", "Declined"],
    et: ["Analüütika eelistused", "Kas lubad Google Analyticsil ja Vercelil mõõta selle saidi külastusi?", "Luba", "Keeldu", "Lubatud", "Keelatud"],
    fi: ["Analytiikka-asetukset", "Sallitko Google Analytics + Vercelin mitata tämän sivuston käyntejä?", "Salli", "Hylkää", "Sallittu", "Hylätty"],
    fr: ["Préférences de mesure d’audience", "Autoriser Google Analytics + Vercel à mesurer les visites de ce site ?", "Autoriser", "Refuser", "Autorisé", "Refusé"],
    pt: ["Preferências de análise", "Permitir que o Google Analytics + Vercel meça as visitas a este site?", "Permitir", "Recusar", "Permitido", "Recusado"],
    es: ["Preferencias de analítica", "¿Permitir que Google Analytics + Vercel mida las visitas a este sitio?", "Permitir", "Rechazar", "Permitido", "Rechazado"],
    it: ["Preferenze di analisi", "Consentire a Google Analytics + Vercel di misurare le visite a questo sito?", "Consenti", "Rifiuta", "Consentito", "Rifiutato"],
    ja: ["アクセス解析の設定", "Google アナリティクス + Vercelによるこのサイトの訪問計測を許可しますか？", "許可", "拒否", "許可済み", "拒否済み"],
    ko: ["방문 통계 설정", "Google 애널리틱스 + Vercel에서 이 사이트의 방문을 측정하도록 허용할까요?", "허용", "거부", "허용됨", "거부됨"],
    zh: ["網站分析偏好設定", "允許 Google Analytics + Vercel 統計此網站的瀏覽量嗎？", "允許", "拒絕", "已允許", "已拒絕"],
  };

let optedOut = false;

function preferences() {
  const { protocol, hostname, port, pathname, search, hash } = location;
  if (haamInternalTraffic() || protocol !== "https:" || port || window.top !== window || !hosts.includes(hostname) ||
      !paths.includes(pathname) || search || hash || navigator.doNotTrack === "1" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true)) return "";
  if (optedOut) return "denied";
  try {
    const saved = localStorage.getItem(preferenceKey);
    return saved === "granted" || saved === "denied" ? saved : "unset";
  } catch {
    return "";
  }
}

function listen(update: () => void) {
  const events = ["storage", "popstate", "hashchange", "pageshow", "haam:analytics"];
  for (const event of events) window.addEventListener(event, update);
  return () => { for (const event of events) window.removeEventListener(event, update); };
}

function choose(value: "granted" | "denied") {
  try {
    localStorage.setItem(preferenceKey, value);
    optedOut = false;
  } catch {
    // If preferences cannot be saved, stop collection for this document.
    if (value === "granted") return;
    optedOut = true;
  }
  window.dispatchEvent(new Event("haam:analytics"));
  if (value === "denied") {
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.trim().split("=")[0];
      if (/^haam_project_+ga(?:_2JS9WPRSJB)?$/.test(name)) {
        document.cookie = `${name}=; Max-Age=0; Path=/; Secure`;
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}; Secure`;
      }
    }
  }
}

// Keep Google scripts in a separate, empty document. Automatic listeners see
// no site forms or links. Removing this frame stops them on opt-out or unmount.
function measurementPage() {
  const page = JSON.stringify({
    page_location: location.origin + location.pathname,
    page_referrer: "",
    page_title: project,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: location.hostname,
    cookie_prefix: "haam_project",
  }).replace(/</g, "\\u003c");
  return `<!doctype html><meta name="referrer" content="no-referrer">
    <script>
      window.dataLayer = [];
      function gtag(){dataLayer.push(arguments)}
      gtag("consent", "default", {analytics_storage:"granted", ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied"});
      gtag("js", new Date());
      gtag("config", "${measurement}", ${page});
      gtag("event", "page_view", {send_to:"${measurement}"});
    </script>
    <script async referrerpolicy="no-referrer" src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script>`;
}

export default function VisitAnalytics() {
  const saved = useSyncExternalStore(listen, preferences, () => "");
  useEffect(() => { if (saved === "granted") countPublicView(); }, [saved]);
  if (!saved) return null;
  const lang = document.documentElement.lang.toLowerCase().split("-")[0];
  const [label, question, allow, decline, allowed, declined] = copyByLanguage[lang] || copyByLanguage.en;
  const style = {
    color: "CanvasText", background: "Canvas", border: "1px solid GrayText",
    padding: "0.5rem 0.75rem", minHeight: "2.75rem", marginInlineEnd: "0.4rem",
    borderRadius: "0.4rem", cursor: "pointer", font: "inherit",
  };
  return (
    <div style={{ font: "14px/1.5 system-ui, sans-serif", padding: "1rem", textAlign: "start" }}>
      <details>
        <summary style={{ cursor: "pointer", textDecoration: "underline", paddingBlock: "0.6rem" }}>{label}</summary>
        <p style={{ marginBlock: "0.5rem" }}>{question}</p>
        <button type="button" style={style} aria-pressed={saved === "granted"} onClick={() => choose("granted")}>{allow}</button>
        <button type="button" style={style} aria-pressed={saved === "denied"} onClick={() => choose("denied")}>{decline}</button>
        <span role="status">{saved === "granted" ? allowed : saved === "denied" ? declined : ""}</span>
      </details>
      {saved === "granted" && <iframe hidden title={label} referrerPolicy="no-referrer" srcDoc={measurementPage()} />}
    </div>
  );
}

// One opted-in production pageview. Keep automatic SPA, form and referrer
// tracking out of the parent document and recheck consent after loading.
function countPublicView() {
  const page = location.href;
  function eligibleForView() {
    if (haamInternalTraffic()) return false;
    try {
      return window.top === window && location.protocol === "https:" &&
        ["www.proxysociety.org"].includes(location.host) &&
        location.href === page && page === location.origin + location.pathname &&
        navigator.doNotTrack !== "1" &&
        !("globalPrivacyControl" in navigator && navigator.globalPrivacyControl) &&
        (localStorage.getItem("haam-project-analytics-consent-v2") === "granted");
    } catch { return false; }
  }
  if (!eligibleForView() || document.getElementById("public-view-counter")) return;
  const frame = document.createElement("iframe");
  frame.id = "public-view-counter";
  frame.title = "Optional Vercel pageview";
  frame.hidden = true;
  frame.referrerPolicy = "no-referrer";
  document.body.append(frame);
  const doc = frame.contentDocument;
  if (!doc || !frame.contentWindow) return;
  const script = doc.createElement("script");
  script.src = location.origin + "/_vercel/insights/script.js";
  script.referrerPolicy = "no-referrer";
  script.dataset.endpoint = location.origin + "/_vercel/insights";
  script.dataset.disableAutoTrack = "1";
  let sent = false;
  Object.assign(frame.contentWindow, { vaq: [
    ["beforeSend", (event: { type: string }) => {
      if (sent || event.type !== "pageview" || !eligibleForView()) return null;
      sent = true;
      return { type: "pageview", url: page };
    }],
    ["pageview", {}],
  ] });
  script.onerror = () => frame.remove();
  doc.head.append(script);
}
