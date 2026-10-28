import fs from "node:fs/promises";
import assert from "node:assert/strict";

const DAY = "2026-10-28";
const ROOT = "writing/outreach/chickens-no-cages/2026-10-28";
const URLS = {
  tracker: "https://www.proxysociety.org/et/projects/chickens-no-cages#outreach",
  rights: "https://www.proxysociety.org/et/projects/chickens-no-cages/rights",
  b970: "https://www.riigikogu.ee/tegevus/eelnoud/17d85189-4af5-4c62-bddb-becd8b3c01f3/loomakaitseseaduse-muutmise-seadus/",
  b828: "https://www.riigikogu.ee/tegevus/eelnoud/e5671f5a-d571-4fcb-96d5-cd2afd5734c4/loomakaitseseaduse-muutmise-seadus/",
  agenda: "https://www.riigikogu.ee/pressiteated/riigikogu-eelinfo-26-oktoobrist-1-novembrini-2/",
  minutes: "https://www.riigikogu.ee/tegevus/dokumendiregister/dokument/2e5fed35-e084-4f40-98e2-8ead948e3529/",
  minutesCopy: "https://dokumendiregistrid.karlerss.com/dokumendid/1168780/maek-protokoll-19102026",
  welfare: "https://www.riigikogu.ee/pressiteated/riigikogu-tugevdab-loomade-heaolu-kaitset-ja-jarelevalvet/"
};

async function replaceFile(path, transform) {
  const original = await fs.readFile(path, "utf8");
  const changed = transform(original);
  if (changed !== original) await fs.writeFile(path, changed);
}
function replaceOnce(text, a, b) {
  if (text.includes(b)) return text;
  assert(text.includes(a), "Expected source anchor missing: " + a.slice(0,100));
  return text.replace(a,b);
}

await replaceFile("app/components/ChickenOutreachTracker.tsx", (s) => {
  s = replaceOnce(s, 'import Image from "next/image";', 'import Image from "next/image";\nimport ChickenLegislativeUpdate, { ChickenMemberLegislativeUpdate } from "./ChickenLegislativeUpdate";\nimport { chickenLegislativeSources } from "../chicken-legislation";');
  s = replaceOnce(s, 'billTwoStatus: "Introduced 17 June 2026, referred to the Rural Affairs Committee",', 'billTwoStatus: "Sent to first reading; plenary date not yet verified (checked 28 October 2026)",');
  s = replaceOnce(s, 'billTwoStatus: "Algatatud 17.06.2026; juhtivkomisjon on maaelukomisjon",', 'billTwoStatus: "Saadetud esimesele lugemisele; täiskogu kuupäev kinnitamata (kontrollitud 28.10.2026)",');
  s = replaceOnce(s, 'billTwoStatus: "2026 年 6 月 17 日提出，交由農村事務委員會審查",', 'billTwoStatus: "已送交一讀；尚未核實院會日期（2026 年 10 月 28 日查核）",');
  s = replaceOnce(s, '      <div className={styles.issuePanel}>', '      <ChickenLegislativeUpdate locale={locale} />\n\n      <div className={styles.issuePanel}>');
  const oldLink = '<a href="https://www.riigikogu.ee/pressiteated/muu-pressiteade-et/menetlusse-voeti-eelnou-tarbijakaitse-kohta/" target="_blank" rel="noreferrer">';
  s = replaceOnce(s, oldLink, '<a href={chickenLegislativeSources.bill970} target="_blank" rel="noopener noreferrer">');
  s = replaceOnce(s, '                  <div className={styles.entryBody}>\n                    <div>', '                  <div className={styles.entryBody}>\n                    <div>\n                      <ChickenMemberLegislativeUpdate name={member.name} locale={locale} />');
  return s;
});

await replaceFile("app/projects-data.ts", (s) => {
  s = replaceOnce(s, 'A second Animal Protection Act amendment file, 970 SE, was initiated on 17 June 2026 and assigned to the Rural Affairs Committee.', '970 SE is marked sent to first reading as checked on 28 October 2026. Its plenary date and the outcome of the 26 October committee agenda item have not been verified.');
  s = replaceOnce(s, '另一個動物保護法修正案 970 SE 於 2026 年 6 月 17 日提出，並交由農村事務委員會處理。', '2026 年 10 月 28 日查核時，970 SE 已列為送交一讀；尚未核實院會日期及 10 月 26 日委員會議程的具體結果。');
  return s;
});
await replaceFile("app/chicken-locales.ts", (s) => replaceOnce(s,
  'Eelnõu 828 SE läbis esimese lugemise 22. aprillil 2026. 970 SE algatati 17. juunil 2026 ning suunati maaelukomisjoni.',
  '828 SE esimene lugemine on lõpetatud. 28.10.2026 kontrolli järgi on 970 SE saadetud esimesele lugemisele; täiskogu kuupäev ja 26. oktoobri komisjoniarutelu täpne tulemus on kinnitamata.'));

// Preserve the historical quotation and membership audit dates. Updating a bill
// status must not imply that all 101 quotations, roles or contacts were re-audited.
const data = await fs.readFile("app/chicken-outreach-data.ts", "utf8");
const marker = "export const chickenMembers: ChickenMember[] = ";
assert(data.includes(marker));
const members = JSON.parse(data.slice(data.indexOf(marker)+marker.length).trim().replace(/;\s*$/, ""));
assert.equal(members.length,101);
assert(members.every(m=>m.outreach.status === "not_contacted" && m.outreach.contactedAt === null));

const procedural = new Map([
  ["Anti Allas", "Maaelukomisjoni 19. oktoobri protokollist nägin, et tegite ettepaneku lisada 828 SE nädala töökavasse ning hääletasite selle poolt. Soovin küsida, millist konkreetset sammu peate nüüd 970 SE edasiliikumiseks kõige olulisemaks."],
  ["Kalev Stoicescu", "Maaelukomisjoni 19. oktoobri protokollist nägin, et toetasite Anti Allase ettepanekut lisada 828 SE arutelu nädala töökavasse. Milline võiks Teie hinnangul olla nüüd 970 SE järgmine sisuline samm?"],
  ["Maido Ruusmann", "Maaelukomisjoni 19. oktoobri protokollis on kirjas Teie vastuhääl ettepanekule lisada 828 SE selle nädala töökavasse. Protokollis viidatakse samas 970 SE arutamisele järgmisel nädalal. Ma ei käsitle seda häält seisukohana puurispidamise keelustamise kohta. Kas küsimus oli eelnõude menetlusjärjekorras ning millist edasist ajakava peate sobivaks?"],
  ["Andrus Seeme", "Lugesin maaelukomisjoni 19. oktoobri protokolli: olite vastu 828 SE lisamisele selle nädala töökavasse, samal ajal viidati 970 SE järgmise nädala arutelule. Ma ei järelda sellest Teie suhtumist puurispidamise keelustamisse. Millist lahendust ja menetlusajakava peate praegu mõistlikuks?"]
]);
const shortQuestions = {
  "Jaak Aab": "Millist investeeringutoetust peate nüüd vajalikuks, et kavandatud 2035. aasta üleminek oleks tootjatele teostatav?",
  "Peeter Ernits": "Kuidas tuleks Teie hinnangul lahendada impordi ja puurikanade munade müügi küsimus, et loomade heaolu paraneks ilma probleemi mujale nihutamata?",
  "Heljo Pikhof": "Milline järgmine seadusandlik samm aitaks selle heaoluküsimuse nüüd praktilise lahenduseni viia?",
  "Anti Poolamets": "Kas peate müügipiiranguid jätkuvalt oluliseks ning kuidas võiks neid Teie hinnangul seostada 970 SE menetlusega?",
  "Riina Sikkut": "Mis aitaks Teie hinnangul muuta kavandatud ülemineku seaduslikult selgeks ja tootjatele teostatavaks?",
  "Tiit Maran": "Mis on Teie hinnangul 970 SE praegune peamine takistus ja milline konkreetne samm aitaks selle täiskogu aruteluni viia?",
  "Züleyxa Izmailova": "Kas pärast maikuist sõnavõttu on menetluse takistused selgemaks saanud ning mida oleks nüüd vaja 970 SE edasiliikumiseks?",
  "Arvo Aller": "Kas kavandatud üleminek kuni 2035. aastani muudab Teie varasemat hinnangut ajale ja kuludele, ning millised tingimused peaksid olema täidetud?",
  "Andrei Korobeinik": "Milline takistus takistab Teie hinnangul praegu 970 SE sisulist arutamist ning mida tuleks selle ületamiseks teha?"
};
const consent = "Koondan avalikke allikaid projektis „Kanad ilma puurideta“. Palun märkige, kas Teie vastust võib nimega avaldada; ilma eraldi kokkuleppeta vastuse sisu ei avalda. Sobib ka viide juba avaldatud seisukohale.";
const latest = "28. oktoobri seisuga on 970 SE ametlik staatus „Saadetud esimesele lugemisele“ ning see oli maaelukomisjoni 26. oktoobri päevakorras. Täiskogu arutelu kuupäeva ja komisjoni täpset otsust ei ole ma veel kinnitanud. 828 SE esimene lugemine on lõpetatud; teise lugemise etapp ei tähenda, et teine lugemine oleks toimunud.";
const escape = (s)=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const slug = (s)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const index=[];
await fs.mkdir(ROOT,{recursive:true});
await fs.mkdir("outreach-artifact/html",{recursive:true});
for(const m of members){
  let opening, source, evidence, question;
  if(m.name === "Urmas Kruuse"){
    opening = "Riigikogu 21. oktoobri pressiteade vahendas Teie seisukohta seoses eelnõuga 899 SE: loomade heaolu ei peaks sõltuma üksnes heast tahtest, vaid vajab selgeid nõudeid. Mõistan, et see käsitles teist loomakaitseküsimust, mitte kanade puurispidamist.";
    source=URLS.welfare; evidence="attributed_paraphrase_other_bill";
    question="Kas peate sama põhimõtet asjakohaseks ka munakanade puhul ning milline on 970 SE esimese lugemise ajakava pärast 26. oktoobri päevakorrapunkti?";
  }else if(procedural.has(m.name)){
    opening=procedural.get(m.name);source=URLS.minutes; evidence="recorded_procedural_action_not_position";
    question="Kas eelnõus kavandatud 1. jaanuari 2027 tähtaeg uute puuripõhiste tootmissüsteemide piiramiseks on endiselt realistlik?";
  }else if(m.quote && !m.quote.text.includes("…") && !["Mait Klaassen","Madis Kallas","Anastassia Kovalenko-Kõlvart"].includes(m.name)){
    opening="Lugesin Teie "+m.quote.date+" avalikku sõnavõttu: „"+m.quote.text.replace(/[.]$/,"")+"“. Soovin küsida, kuidas hindate seda küsimust praeguses menetlusetapis.";
    source=m.quote.source;evidence="relevant_direct_quote";question=shortQuestions[m.name]||"Millist järgmist sammu või tingimust peate oluliseks, et 970 SE üle saaks sisuliselt otsustada?";
  }else if(m.actions.some(a=>a.kind==="initiated970")){
    opening="Märkasin 970 SE ametlikult lehelt, et olete selle algatajate seas. Soovin küsida Teie praegust hinnangut eelnõu edasisele menetlusele.";
    source=URLS.b970;evidence="documented_bill_initiation";question="Mis vajab praegu lahendamist, et 970 SE esimene lugemine saaks toimuda ning tootjate üleminek oleks selgelt kavandatud?";
  }else if(m.actions.some(a=>a.kind==="initiated828")){
    opening="Märkasin 828 SE ametlikult lehelt, et olete selle algatajate seas. Nüüd on 970 SE märgitud saadetuks esimesele lugemisele ning soovin küsida, milline tee aitaks küsimuse lahenduseni viia.";
    source=URLS.b828;evidence="documented_bill_initiation";question="Kuidas tuleks Teie hinnangul kahe eelnõu edasine menetlus korraldada ja mis aitaks vältida uut viivitust?";
  }else if(m.name==="Mait Klaassen"||m.name==="Toomas Uibo"){
    opening="Lugesin Teie 22. aprilli 2026 sõnavõttu eelnõu 828 SE esimesel lugemisel. Soovin küsida Teie tänast hinnangut ülemineku tingimustele, mitte järeldada seda üksnes varasemast arutelust.";
    source="https://stenogrammid.riigikogu.ee/202604221400";evidence="documented_relevant_debate";question="Millised tootmise, heaolu ja ülemineku rahastamise küsimused peaks 970 SE menetluses esmajärjekorras lahendama?";
  }else if(m.name==="Siim Pohlak"){
    opening="Uurin 970 SE edasist menetlust maaelukomisjonis. 19. oktoobri protokollis on Teid märgitud puudujaks; ma ei järelda sellest Teie seisukohta.";
    source=URLS.minutes;evidence="documented_absence_no_inference";question="Milline on Teie hinnang 970 SE kavandatud üleminekule ja millised küsimused vajavad enne esimest lugemist vastust?";
  }else{
    opening="Kirjutan, et küsida Teie praegust seisukohta munakanade puurispidamise lõpetamise kohta. Ma ei soovi seda tuletada Teie erakonnast ega muul teemal tehtud avalikest sõnavõttudest.";
    source=URLS.b970;evidence="no_relevant_personal_hook_verified";question="Kas toetate 970 SE sisulist arutamist ning milline tingimus on Teie jaoks kõige olulisem, et loomade heaolu ja tootjate üleminek oleksid mõlemad arvestatud?";
  }
  const subject=m.name==="Urmas Kruuse"?"970 SE: selged nõuded ja esimese lugemise ajakava":procedural.has(m.name)?"970 SE järgmine samm pärast 26. oktoobri päevakorda":"970 SE: Teie seisukoht ja järgmised sammud";
  const paragraphs=["Tere, "+m.name+"!",opening,latest,question,consent,"Aitäh!\nKris Haamer\nProxy Society\nkris@proxysociety.org"];
  const refs=[{label:"Viidatud avalik allikas",url:source},{label:"970 SE ametlik menetlusseis",url:URLS.b970},{label:"26. oktoobri komisjoni päevakord",url:URLS.agenda},{label:"Kanad ilma puurideta",url:URLS.tracker},{label:"Allikad ja andmekaitse",url:URLS.rights}];
  const unique=[...new Map(refs.map(x=>[x.url,x])).values()];
  const body=paragraphs.join("\n\n")+"\n\n"+unique.map(r=>r.label+": "+r.url).join("\n");
  const html=paragraphs.map(p=>"<p>"+escape(p).replaceAll("\n","<br>")+"</p>").join("\n")+"<p>"+unique.map(r=>'<a href="'+escape(r.url)+'">'+escape(r.label)+"</a>").join("<br>")+"</p>";
  const basename=slug(m.name);
  await fs.writeFile(ROOT+"/"+basename+".md","# "+m.name+"\n\nStatus: UNSENT; human review required. Prepared "+DAY+".\nEvidence: "+evidence+"\n\nSubject: "+subject+"\n\n"+body+"\n");
  await fs.writeFile("outreach-artifact/html/"+basename+".html",html);
  index.push({name:m.name,slug:basename,subject,evidence,reviewStatus:"human_review_required",sent:false,body,html});
}
await fs.writeFile("outreach-artifact/drafts.json",JSON.stringify(index,null,2));
await fs.writeFile(ROOT+"/index.json",JSON.stringify(index.map(({name,slug,subject,evidence,reviewStatus,sent})=>({name,file:slug+".md",subject,evidence,reviewStatus,sent})),null,2)+"\n");
await fs.writeFile(ROOT+"/README.md",`# Updated Estonian first-contact drafts\n\nPrepared ${DAY}; all **101** texts remain **UNSENT**, and require human review. No Gmail draft ID, private reply, recipient mailbox or private correspondence is included. Current official bill statuses and source dates are separated from the 23 October quotation audit.\n\nEach draft uses a relevant verified quotation, a documented act, or an explicit honest inquiry where no relevant personal hook has been verified. Unrelated public excerpts are never repurposed as cage-housing positions. Kruuse's 21 October statement is a press-release paraphrase about 899 SE, not a direct quote or evidence of support for 970 SE. Procedural votes from 19 October remain procedural. No plenary date or outcome for the 26 October committee agenda is invented.\n\n[Manifest](index.json) · [Current legislative research](../../../../research/chickens-no-cages/legislative-update-2026-10-28.md)\n`);

const addIndex=async(path,title,line)=>replaceFile(path,(s)=>s.includes(line)?s:s+"\n\n## "+title+"\n\n"+line+"\n");
await addIndex("README.md","Chickens, No Cages: 28 October update","[Current legislative sources](research/chickens-no-cages/legislative-update-2026-10-28.md) · [101 updated, unsent Estonian drafts](writing/outreach/chickens-no-cages/2026-10-28/README.md). Website updates cover EN, ET and Traditional Chinese; procedural votes are not policy scores.");
await addIndex("research/README.md","28 October: cage-bill follow-through","[970 SE and 828 SE update](chickens-no-cages/legislative-update-2026-10-28.md): independently checked statuses, 19 October procedural vote (registered 26 October), 26 October agenda, and separate 899 SE attribution.");
await addIndex("research/chickens-no-cages/README.md","Latest legislative check: 28 October 2026","[Read the dated legislative update](legislative-update-2026-10-28.md). Earlier 23 October quote and roster snapshots are historical; the new legislative panel has its own check date. [Revised unsent outreach](../../writing/outreach/chickens-no-cages/2026-10-28/README.md). Daily condition-based monitoring is enabled; it notifies about verified changes, without sending mail or automatically publishing edits.");
await addIndex("writing/README.md","Current cage-housing outreach","[101 revised Estonian drafts, 28 October 2026](outreach/chickens-no-cages/2026-10-28/README.md). These supersede earlier unreviewed wording, remain unsent and require recipient/source review. No unrelated quotation is used as a cage-policy hook.");
for(const path of ["writing/programmes/chickens-outreach-tracker.md","writing/programmes/chickens-outreach-et.md"]){
 await addIndex(path,"28 October 2026 legislative refresh","The canonical new trilingual copy is in `app/chicken-legislation.ts` and `app/components/ChickenLegislativeUpdate.tsx`. The 101-person research snapshot remains separately dated. [Sources](../../research/chickens-no-cages/legislative-update-2026-10-28.md). No emails were sent.");
}
console.log("REFRESH_COMPLETE",JSON.stringify({draftTexts:index.length,sourceSpecific:index.filter(d=>d.evidence!=="no_relevant_personal_hook_verified").length,needsPersonalHook:index.filter(d=>d.evidence==="no_relevant_personal_hook_verified").length,emailsSent:0,legislationChecked:DAY}));
