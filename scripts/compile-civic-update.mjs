/** Compile the dated, reviewed civic update without changing frozen translations. */
import assert from "node:assert/strict";
import fs from "node:fs";
import {registry} from "./language-registry.mjs";

const directory = "writing/chickens-no-cages/2026-11-05-localization";
const replyDirectory = "writing/chickens-no-cages/2026-11-17-localization";
const legislationDirectory = "writing/chickens-no-cages/2026-11-13-legislation-localization";
const firstReadingDirectory = "writing/chickens-no-cages/2026-11-16-first-reading-localization";
const firstReadingFields = Object.keys(JSON.parse(fs.readFileSync(`${firstReadingDirectory}/en.json`, "utf8")));
const coverageDirectory = "writing/chickens-no-cages/2026-11-17-coverage-localization";
const coverageFields = Object.keys(JSON.parse(fs.readFileSync(`${coverageDirectory}/en.json`, "utf8")));
const latest = JSON.parse(fs.readFileSync("writing/chickens-no-cages/2026-11-21-localization.json", "utf8"));
const latestFields = [
  "snapshot", "repliesIntro", "coverageOfficialBody",
  "coverageScheduleTitle", "coverageScheduleBody", "coveragePriaTitle", "coveragePriaBody", "coverageGrantUpdate"
];
const ministryCopy = JSON.parse(fs.readFileSync("writing/chickens-no-cages/2026-12-02-ministry-localization.json", "utf8"));
const ministryFields = ["coverageIntro", "coverageMinistryTitle", "coverageGrantUpdate", "coverageCommissionBody", "coverageCommissionLabel"];
const ptaCopy = JSON.parse(fs.readFileSync("writing/chickens-no-cages/2026-12-04-pta-localization.json", "utf8"));
const ptaFields = [
  "coveragePtaTitle", "coveragePtaBody", "coveragePtaMeasure", "coveragePtaYtd",
  "coveragePtaBusinesses", "coveragePtaWelfare", "coveragePtaDisease",
  "coveragePtaCages", "coveragePtaOrders", "coveragePtaNote"
];
const decemberCopy = JSON.parse(fs.readFileSync("writing/chickens-no-cages/2026-12-08-localization.json", "utf8"));
const decemberFields = ["status", "verified", "legislation", "billStatus"];
const reviewCopy = JSON.parse(fs.readFileSync("writing/chickens-no-cages/2026-12-16-localization.json", "utf8"));
const summaries = ["lahe", "toomast"].map(name =>
  JSON.parse(fs.readFileSync(`research/chickens-no-cages/reply-${name}-2026-12-07.json`, "utf8"))
);
const legislationFields = ["legislation", "billStatus"];
const locales = registry.languagePlan.map(([code])=>code).filter(code=>registry.activeLocales.includes(code));
const replyFields = ["verified", "snapshot", "repliesTitle", "repliesIntro", "replySource", "readReply", "publicationScope", "publicationUpdated"];
const copies = Object.fromEntries(locales.map(locale => {
  const reply = JSON.parse(fs.readFileSync(`${replyDirectory}/${locale}.json`, "utf8"));
  assert.deepEqual(Object.keys(reply), replyFields, `${locale}: reviewed reply-update fields`);
  const legislation = JSON.parse(fs.readFileSync(`${legislationDirectory}/${locale}.json`, "utf8"));
  assert.deepEqual(Object.keys(legislation), legislationFields, `${locale}: reviewed legislative-update fields`);
  const firstReading = JSON.parse(fs.readFileSync(`${firstReadingDirectory}/${locale}.json`, "utf8"));
  assert.deepEqual(Object.keys(firstReading), firstReadingFields, `${locale}: reviewed first-reading summary fields`);
  const coverage = JSON.parse(fs.readFileSync(`${coverageDirectory}/${locale}.json`, "utf8"));
  assert.deepEqual(Object.keys(coverage), coverageFields, `${locale}: reviewed public-response fields`);
  const current = latest[locale];
  assert.deepEqual(Object.keys(current), latestFields, `${locale}: reviewed 21 November fields`);
  const ministry = ministryCopy[locale];
  assert.deepEqual(Object.keys(ministry), ministryFields, `${locale}: reviewed ministry and Commission fields`);
  const pta = ptaCopy[locale];
  assert.deepEqual(Object.keys(pta), ptaFields, `${locale}: reviewed PTA inspection fields`);
  const {status, verified, snapshot, replyDisclosure} = reviewCopy[locale];
  const december = decemberCopy[locale];
  assert.deepEqual(Object.keys(december), decemberFields, `${locale}: reviewed December outreach and legislation fields`);
  return [locale, {...JSON.parse(fs.readFileSync(`${directory}/${locale}.json`, "utf8")), ...reply, ...legislation, ...firstReading, ...coverage, ...current, ...ministry, ...pta, ...december, status, verified, snapshot, replyDisclosure, firstReadingNext: december.billStatus, coverageOfficialBody: december.legislation}];
}));
const fields = Object.keys(copies.en);
assert.equal(firstReadingFields.length, 13);
assert.equal(coverageFields.length, 23);
assert.equal(fields.length, 70);
for (const [locale, copy] of Object.entries(copies)) {
  assert.deepEqual(Object.keys(copy), fields, `${locale}: all fields in source order`);
  for (const field of fields) assert(typeof copy[field] === "string" && copy[field].trim(), `${locale}/${field}: empty`);
  for (const field of ["status", "sent", "verified", "directory"]) assert(copy[field].includes("101"), `${locale}/${field}: recipient count`);
  for (const token of ["101", "96", "90", "13", "88"]) assert(copy.verified.includes(token), `${locale}: outreach counts`);
  assert(copy.status.includes("13") && copy.status.includes("2026-12-16"), `${locale}: dated respondent count`);
  assert(copy.snapshot.includes("88") && copy.snapshot.includes(copy.replyDisclosure), `${locale}: published reply breakdown`);
  assert(copy.replyDisclosure.includes("11") && (locale === "ar" || copy.replyDisclosure.includes("2")), `${locale}: excerpts and summaries`);
  for (const token of ["970 SE", "2027", "2035"]) assert(copy.provisions.includes(token), `${locale}: proposed provisions`);
  assert(copy.legislation.includes("970 SE") && copy.legislation.includes("Urmas Kruuse"), `${locale}: bill and rapporteur`);
  assert(copy.coverageMinistryTitle.includes("970 SE") && copy.coverageGrantUpdate.includes("970 SE"), `${locale}: bill in ministry reply`);
  assert(copy.coverageCommissionBody.includes("2026"), `${locale}: public EU proposal timetable`);
  for (const field of legislationFields) {
    assert(copy[field].includes("2026") && /17[.:]15/.test(copy[field]), `${locale}/${field}: dated amendment deadline and local time`);
  }
}
const base = Object.fromEntries(["en", "et", "zh-TW"].map(locale => [locale, copies[locale]]));
fs.writeFileSync("app/chicken-campaign-copy.ts", "// Generated by scripts/compile-civic-update.mjs from the dated writing record.\nexport const chickenCampaignCopy = " + JSON.stringify(base, null, 2) + " as const;\n");
// The dated 26 October event still renders the earlier proposal, so retain its
// translation after the current legislation field advances to the new status.
const historicalLegislation = Object.fromEntries(locales.map(locale => [locale,
  JSON.parse(fs.readFileSync(`${directory}/${locale}.json`, "utf8")).legislation
]));
// Base editions read the attributed records directly. Other editions use the same
// English lookup keys as the rest of the civic catalog.
function summaryEntries(locale) {
  const local = reviewCopy[locale].summaries;
  const label = local?.label ?? summaries[0].copy[locale]?.label;
  assert(label?.trim(), `${locale}: summary label`);
  return [
    [summaries[0].copy.en.label, label],
    ...summaries.map(reply => {
      const body = local?.[reply.id] ?? reply.copy[locale]?.body;
      assert(body?.includes("2035") && body !== reply.copy.en.body, `${locale}: ${reply.name} summary`);
      return [reply.copy.en.body, body];
    })
  ];
}
const catalogs = Object.fromEntries(locales.filter(locale => locale !== "en").map(locale => [locale, Object.fromEntries([
  ...fields.map(field => [copies.en[field], copies[locale][field]]),
  ...summaryEntries(locale),
  [historicalLegislation.en, historicalLegislation[locale]]
])]));
fs.writeFileSync("app/localization/civic-update.json", JSON.stringify(catalogs, null, 2) + "\n");
console.log(JSON.stringify({ civicUpdateLocales: locales.length, fields: fields.length }));
