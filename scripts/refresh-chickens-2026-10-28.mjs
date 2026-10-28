/**
 * Manual export only. Run from the repository root:
 * node scripts/refresh-chickens-2026-10-28.mjs [output-directory]
 *
 * This does not edit website sources, commit files, access Gmail or send mail.
 * The dated output is a review packet, not authorization to deliver it.
 * Re-check facts before using these historical 28 October 2026 drafts.
 */
import fs from "node:fs/promises";
import assert from "node:assert/strict";
import path from "node:path";

const DAY = "2026-10-28";
const OUT = path.resolve(process.argv[2] || "outreach-artifact/2026-10-28");
const FROM = "Kris Haamer | Proxy Society <kris@proxysociety.org>";
const sources = {
  b970: "https://www.riigikogu.ee/tegevus/eelnoud/17d85189-4af5-4c62-bddb-becd8b3c01f3/loomakaitseseaduse-muutmise-seadus/",
  b828: "https://www.riigikogu.ee/tegevus/eelnoud/e5671f5a-d571-4fcb-96d5-cd2afd5734c4/loomakaitseseaduse-muutmise-seadus/",
  agenda: "https://www.riigikogu.ee/pressiteated/riigikogu-eelinfo-26-oktoobrist-1-novembrini-2/",
  minutes: "https://www.riigikogu.ee/tegevus/dokumendiregister/dokument/2e5fed35-e084-4f40-98e2-8ead948e3529/",
  welfare: "https://www.riigikogu.ee/pressiteated/riigikogu-tugevdab-loomade-heaolu-kaitset-ja-jarelevalvet/",
  april: "https://stenogrammid.riigikogu.ee/202604221400",
  tracker: "https://www.proxysociety.org/et/projects/chickens-no-cages#outreach",
  rights: "https://www.proxysociety.org/et/projects/chickens-no-cages/rights"
};
const latest = "28. oktoobri seisuga on 970 SE ametlik staatus „Saadetud esimesele lugemisele“. See oli ka maaelukomisjoni 26. oktoobri päevakorras, kuid täiskogu kuupäeva ja komisjoni täpset otsust ei ole ma veel kinnitanud.";
const publication = "Koondan avalikke allikaid projektis „Kanad ilma puurideta“. Palun märkige, kas Teie vastust võib nimega avaldada; ilma eraldi kokkuleppeta vastuse sisu ei avalda. Sobib ka viide juba avaldatud seisukohale.";
const questions = {
  "Tiit Maran": "Mis on 970 SE praegune peamine takistus ning milline konkreetne samm aitaks selle täiskogu aruteluni viia?",
  "Arvo Aller": "Kas üleminek kuni 2035. aastani muudab Teie varasemat hinnangut ajale ja kuludele ning millised tingimused peaksid olema täidetud?",
  "Züleyxa Izmailova": "Kas pärast maikuist sõnavõttu on takistused selgemaks saanud ning milline järgmine samm aitaks nüüd 970 SE menetlust edasi viia?",
  "Jaak Aab": "Milline investeeringutoetus aitaks Teie hinnangul muuta 2035. aastaks kavandatud ülemineku tootjatele teostatavaks?",
  "Peeter Ernits": "Kuidas tuleks Teie hinnangul käsitleda munade müüki ja importi, et heaolu paraneks ilma tootmist lihtsalt teistesse riikidesse suunamata?",
  "Heljo Pikhof": "Milline järgmine seadusandlik samm aitaks selle heaoluküsimuse nüüd praktilise lahenduseni viia?",
  "Anti Poolamets": "Kas peate müügipiirangute arutamist jätkuvalt oluliseks ning kuidas võiks seda küsimust seostada 970 SE menetlusega?",
  "Riina Sikkut": "Mis aitaks Teie hinnangul muuta kavandatud ülemineku seaduslikult selgeks ja tootjatele teostatavaks?",
  "Jaak Valge": "Kas edasise menetluse takistus on nüüd selgem ning millist sammu peaks Riigikogu 970 SE puhul järgmisena tegema?",
  "Andrei Korobeinik": "Milline takistus vajab Teie hinnangul praegu lahendamist, et 970 SE saaks sisulise täiskogu arutelu?"
};
const procedural = {
  "Anti Allas": [
    "Maaelukomisjoni 19. oktoobri protokollist nägin, et tegite ettepaneku lisada 828 SE nädala töökavasse ja hääletasite selle poolt. Protokoll registreeriti 26. oktoobril.",
    "Millist konkreetset sammu peate nüüd 970 SE edasiliikumiseks kõige olulisemaks ning kas 2027. aastaks kavandatud algus on endiselt realistlik?"
  ],
  "Kalev Stoicescu": [
    "Maaelukomisjoni 19. oktoobri protokollist nägin, et toetasite Anti Allase ettepanekut lisada 828 SE arutelu nädala töökavasse. Protokollis on kirjas ka 970 SE järgmise nädala arutamise kavatsus.",
    "Milline võiks Teie hinnangul olla nüüd 970 SE järgmine sisuline samm ning mida oleks vaja kokkuleppele jõudmiseks?"
  ],
  "Maido Ruusmann": [
    "Maaelukomisjoni 19. oktoobri protokollis on kirjas Teie vastuhääl ettepanekule lisada 828 SE selle nädala töökavasse. Samas viidati 970 SE arutamisele järgmisel nädalal. Ma ei käsitle seda menetlushäält seisukohana puurispidamise keelustamise suhtes.",
    "Kas küsimus oli eelnõude menetlusjärjekorras ning millist lahendust ja edasist ajakava peate praegu sobivaks?"
  ],
  "Andrus Seeme": [
    "Lugesin maaelukomisjoni 19. oktoobri protokolli: olite vastu 828 SE lisamisele selle nädala töökavasse, samal ajal viidati 970 SE järgmise nädala arutelule. Ma ei järelda sellest Teie suhtumist puurispidamise keelustamisse.",
    "Milline oleks Teie hinnangul 970 SE mõistlik edasine menetlusajakava ja millised küsimused vajavad enne lahendamist?"
  ]
};
const data = await fs.readFile("app/chicken-outreach-data.ts", "utf8");
const marker = "export const chickenMembers: ChickenMember[] = ";
assert(data.includes(marker), "Expected source dataset");
const members = JSON.parse(data.slice(data.indexOf(marker) + marker.length).trim().replace(/;\s*$/, ""));
assert.equal(members.length, 101, "Review changed roster before generating");
assert.equal(new Set(members.map(m => m.name)).size, 101);
assert(members.every(m => m.outreach.status === "not_contacted"), "Do not generate first-contact drafts for people already contacted");
const escape = s => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
await fs.mkdir(path.join(OUT, "markdown"), { recursive: true });
await fs.mkdir(path.join(OUT, "html"), { recursive: true });
const manifest = [];
for (const m of members) {
  let opening, question, category;
  let source = sources.b970;
  let subject = "970 SE: Teie seisukoht ja järgmised sammud";
  if (m.name === "Urmas Kruuse") {
    opening = "Riigikogu 21. oktoobri pressiteade vahendas Teie seisukohta seoses eelnõuga 899 SE: loomade heaolu ei peaks sõltuma üksnes heast tahtest, vaid vajab selgeid nõudeid. Mõistan, et see käsitles teist loomakaitseküsimust, mitte kanade puurispidamist.";
    question = "Kas peate sama põhimõtet asjakohaseks ka munakanade puhul ning milline on praegune ajakava 970 SE täiskogus arutamiseks?";
    source = sources.welfare; category = "attributed_paraphrase_other_bill";
    subject = "970 SE: selged nõuded ja esimese lugemise ajakava";
  } else if (Object.hasOwn(procedural, m.name)) {
    [opening, question] = procedural[m.name]; source = sources.minutes;
    category = "documented_procedural_action_not_policy_vote";
    subject = "970 SE järgmine samm pärast 26. oktoobri päevakorda";
  } else if (Object.hasOwn(questions, m.name)) {
    assert(m.quote && !m.quote.text.includes("…"), "Only complete reviewed quote allowed: " + m.name);
    opening = `Lugesin Teie ${m.quote.date} avalikku sõnavõttu: „${m.quote.text}“`;
    opening += m.name === "Arvo Aller" ? " Mõistan, et see hinnang puudutas toonast nelja- kuni viieaastast üleminekut, mitte hilisemat 2035. aasta tähtaega." : " Soovin küsida, kuidas hindate seda küsimust praeguses menetlusetapis.";
    question = questions[m.name]; source = m.quote.source; category = "dated_relevant_direct_quote";
  } else if (m.actions.some(a => a.kind === "initiated970")) {
    opening = "Märkasin 970 SE ametlikult lehelt, et olete selle algatajate seas. Soovin küsida Teie praegust hinnangut eelnõu edasisele menetlusele.";
    question = "Mis vajab praegu lahendamist, et 970 SE esimene lugemine saaks toimuda ja tootjate üleminek oleks selgelt kavandatud?";
    category = "documented_970_initiation";
  } else if (m.actions.some(a => a.kind === "initiated828")) {
    opening = "Märkasin 828 SE ametlikult lehelt, et olete selle algatajate seas. Selle esimene lugemine on lõpetatud. Nüüd on 970 SE märgitud saadetuks esimesele lugemisele.";
    question = "Kuidas tuleks Teie hinnangul kahe eelnõu edasine menetlus korraldada ja mis aitaks vältida uut viivitust?";
    source = sources.b828; category = "documented_828_initiation";
  } else if (["Mait Klaassen", "Toomas Uibo"].includes(m.name)) {
    opening = "Lugesin Teie 22. aprilli 2026 sõnavõttu eelnõu 828 SE esimesel lugemisel. Soovin küsida Teie tänast hinnangut ülemineku tingimustele, mitte järeldada seda üksnes varasemast arutelust.";
    question = "Millised tootmise, heaolu ja ülemineku rahastamise küsimused peaks 970 SE menetluses esmajärjekorras lahendama?";
    source = sources.april; category = "documented_relevant_debate";
  } else if (m.name === "Siim Pohlak") {
    opening = "Uurin 970 SE edasist menetlust maaelukomisjonis. 19. oktoobri protokollis on Teid märgitud puudujaks; ma ei järelda sellest Teie seisukohta.";
    question = "Milline on Teie hinnang kavandatud üleminekule ja millised küsimused vajavad enne 970 SE esimest lugemist vastust?";
    source = sources.minutes; category = "recorded_absence_no_inference";
  } else {
    opening = "Kirjutan, et küsida Teie praegust seisukohta munakanade puurispidamise lõpetamise kohta. Ma ei soovi seda tuletada Teie erakonnast ega muul teemal tehtud avalikest sõnavõttudest.";
    question = "Kas toetate 970 SE sisulist arutamist ning milline tingimus on Teie jaoks kõige olulisem, et loomade heaolu ja tootjate üleminek oleksid mõlemad arvestatud?";
    category = "honest_inquiry_no_relevant_personal_hook";
  }
  const paragraphs = [`Tere, ${m.name}!`, opening, latest, question, publication, "Aitäh!\nKris Haamer\nProxy Society\nkris@proxysociety.org"];
  const refs = [...new Map([
    [source, "Viidatud avalik allikas"], [sources.b970, "970 SE menetlusseis"],
    [sources.agenda, "26. oktoobri päevakord"], [sources.tracker, "Kanad ilma puurideta"], [sources.rights, "Allikad ja andmekaitse"]
  ]).entries()];
  const file = slug(m.name);
  const reviewStatus = category === "honest_inquiry_no_relevant_personal_hook" ? "research_hold" : "human_review_required";
  const plain = paragraphs.join("\n\n") + "\n\n" + refs.map(([url,label]) => label + ": " + url).join("\n");
  const html = paragraphs.map(p => "<p>" + escape(p).replaceAll("\n", "<br>") + "</p>").join("\n") + "\n<p>" + refs.map(([url,label]) => '<a href="' + escape(url) + '">' + escape(label) + "</a>").join("<br>") + "</p>";
  await fs.writeFile(path.join(OUT,"markdown",file+".md"), `# ${m.name}\n\nPrepared: ${DAY}\nStatus: UNSENT\nReview: ${reviewStatus}\nHook: ${category}\nIntended From: ${FROM}\n\nSubject: ${subject}\n\n${plain}\n`);
  await fs.writeFile(path.join(OUT,"html",file+".html"), html);
  manifest.push({name:m.name,file,subject,hookCategory:category,source,reviewStatus,sent:false});
}
const counts = {total:manifest.length,sourceSpecific:manifest.filter(x=>x.reviewStatus!=="research_hold").length,needsRelevantHook:manifest.filter(x=>x.reviewStatus==="research_hold").length};
await fs.writeFile(path.join(OUT,"manifest.json"),JSON.stringify(manifest,null,2)+"\n");
await fs.writeFile(path.join(OUT,"README.md"),`# 28 October 2026 outreach review packet\n\n${counts.total} UNSENT texts; ${counts.sourceSpecific} with relevant individual source hooks and ${counts.needsRelevantHook} held for further research. Every text still needs human review. This exporter neither sends nor synchronizes Gmail.\n\nIntended sender: ${FROM}. The Gmail connector reset the From alias on the first edited draft; that draft was flagged, and remaining 100 were not overwritten. Restore and verify the sender before any delivery. Source facts are dated and require a fresh check before use.\n\nThe 19 October agenda vote is not a cage-ban vote. 899 SE is not the cage-ban bill. No 970 SE plenary date or 26 October outcome is invented. Private replies are not automatically published.\n`);
console.log("UNSENT_EXPORT",JSON.stringify({...counts,output:OUT,emailsSent:0}));
