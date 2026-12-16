/**
 * Reproducible integrity audit for the published, source-linked MP table.
 * Public speech excerpts are not themselves claims about support or opposition.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const source=readFileSync("app/chicken-outreach-data.ts","utf8");
const marker="export const chickenMembers: ChickenMember[] = ";
const offset=source.indexOf(marker);
assert(offset>=0,"typed member array exists");
const members=JSON.parse(source.slice(offset+marker.length).trim().replace(/;\s*$/,""));
const audit=JSON.parse(readFileSync("research/chickens-no-cages/official-2026-speech-audit.json","utf8"));
const campaign=JSON.parse(readFileSync("research/chickens-no-cages/outreach-2026-11-05.json","utf8"));
const replies=JSON.parse(readFileSync("research/chickens-no-cages/replies-2026-11-21.json","utf8"));
const firstReading=JSON.parse(readFileSync("research/chickens-no-cages/first-reading-970-2026-11-12.json","utf8"));
assert.equal(source.match(/export const chickenOutreachSnapshot = "([^"]+)"/)[1],replies.reviewedAt,"archived member table matches the November review");
assert.equal(source.match(/export const chickenMembershipAudit = "([^"]+)"/)[1],replies.reviewedAt,"membership date matches the fresh roster check");
const previousReplies=JSON.parse(readFileSync("research/chickens-no-cages/replies-2026-11-17.json","utf8"));
assert.deepEqual(replies.replies,previousReplies.replies,"eleven published MP replies and their original dates preserved");
assert.equal(replies.publicationUpdatedAt,previousReplies.reviewedAt,"mailbox review date is distinct from publication practice date");
assert.equal(replies.replies.length,11,"eleven distinct MPs in the 21 November review");
const coverage=JSON.parse(readFileSync("research/chickens-no-cages/public-responses-2026-11-21.json","utf8"));
const ministryReply=JSON.parse(readFileSync("research/chickens-no-cages/ministry-reply-2026-12-02.json","utf8"));
const pta=JSON.parse(readFileSync("public/data/pta-inspections-2025-2026.json","utf8"));
const coverageCopy={
 ...JSON.parse(readFileSync("writing/chickens-no-cages/2026-11-17-coverage-localization/en.json","utf8")),
 ...JSON.parse(readFileSync("writing/chickens-no-cages/2026-11-21-localization.json","utf8")).en,
 ...JSON.parse(readFileSync("writing/chickens-no-cages/2026-12-02-ministry-localization.json","utf8")).en,
 ...JSON.parse(readFileSync("writing/chickens-no-cages/2026-12-04-pta-localization.json","utf8")).en
};
const coverageItems=[pta.item,ministryReply.item,...coverage.items];
const allCoverageSources=[...coverage.sources,...ministryReply.sources,pta.source];
const coverageSources=new Map(allCoverageSources.map(source=>[source.id,source]));
assert.equal(coverageSources.size,allCoverageSources.length,"unique public coverage sources");
assert.equal(coverageItems.length,10,"ten attributed coverage summaries");
assert.equal(new Set(coverageItems.map(item=>item.id)).size,coverageItems.length,"unique source-card anchors");
assert.equal(coverage.checkedAt,replies.reviewedAt,"21 November coverage and MP mailbox review dates");
assert.equal(ministryReply.item.date,ministryReply.checkedAt,"ministry reply has its own review date");
assert.equal(ministryReply.fundingInquiry.status,"question_unanswered","ministry reply does not resolve the grant question");
for(const item of coverageItems){
 assert(coverageSources.has(item.sourceId),"source exists for each public summary");
 assert((item.additionalSources??[]).every(id=>coverageSources.has(id)),"additional sources resolve to public records");
 assert(coverageCopy[item.titleKey]&&coverageCopy[item.bodyKey],"each summary has reviewed writing");
 if(item.updateKey)assert(coverageCopy[item.updateKey],"each coverage update has reviewed writing");
 assert(["official","media","ngo","producer"].includes(item.kind),"source role is explicit");
 assert(item.date===null||/^\d{4}-\d{2}-\d{2}$/.test(item.date),"source publication date is valid");
 if(item.date===null)assert(item.dateNote,"unknown publication date is explained, not inferred from an event");
}
const legislation=JSON.parse(readFileSync("research/chickens-no-cages/legislation-2026-11-21.json","utf8"));
assert.equal(legislation.checkedAt,coverage.checkedAt,"legislation and coverage checked on the same date");
assert.equal(legislation.committeeSchedule.source,coverageSources.get("agenda").url,"committee timing uses the published programme");
assert.equal(legislation.committeeSchedule.discussionDateSetAtReply,false,"secretariat confirmed the preparatory discussion had no date");
assert.equal(legislation.committeeSchedule.billListedInProgramme,false,"970 SE is absent from the cited programme");
assert.equal(coverage.items.find(item=>item.id==="pria-laying-hen-welfare-guidance").sourceId,"priaWelfare","funding card uses the public PRIA guidance");
const note=readFileSync("research/chickens-no-cages/pta-inspections-2026-12-03.md");
assert.equal(pta.source.publicNoteSha256,createHash("sha256").update(note).digest("hex"),"PTA public evidence note matches its source record");
assert.equal(pta.source.publication,"aggregate_inspection_and_corrective_order_figures_with_pta_attribution");
assert.deepEqual(pta.periods,[{year:2025,yearToDate:false},{year:2026,yearToDate:true}],"2026 figures are year to date");
const ptaCounts=Object.fromEntries(pta.rows.map(row=>[row.labelKey,row.values]));
assert.deepEqual(ptaCounts,{
 coveragePtaBusinesses:[40,47],coveragePtaWelfare:[17,16],coveragePtaDisease:[20,28],
 coveragePtaCages:[3,3],coveragePtaOrders:[3,3]
},"PTA approved aggregate counts");
for(const source of allCoverageSources){
 assert.equal(new URL(source.url).protocol,"https:","HTTPS public source");
 assert(/^[a-f0-9]{64}$/.test(source.sha256??source.webExtractSha256??source.publicNoteSha256),"retrieval evidence hash retained");
}
assert.equal(coverage.companyResponseReview.newResponseToFirstReadingVerified,false,"older producer statements are not labeled as a new reaction");
assert.equal(firstReading.bill,"970 SE","first-reading record belongs to the correct bill");
assert.equal(firstReading.sittingDate,"2026-11-11","scheduled sitting date retained");
assert.equal(firstReading.eventDate,"2026-11-12","overnight debate has its actual event date");
assert(firstReading.debateStart.startsWith(firstReading.eventDate)&&firstReading.debateEnd.startsWith(firstReading.eventDate),"debate timestamps match actual event date");
assert(Date.parse(firstReading.debateStart)<Date.parse(firstReading.debateEnd),"ordered debate window");
assert.equal(firstReading.procedure.plenaryVoteHeld,false,"procedural completion is not a plenary voting result");
assert.equal(new URL(firstReading.sourceUrl).hostname,"stenogrammid.riigikogu.ee","official transcript source");
assert.equal(new URL(firstReading.sourceUrl).hash,"#PKP-"+firstReading.agendaItemId,"specific agenda item linked");
assert(/^[a-f0-9]{64}$/.test(firstReading.sourceSha256),"preserved source retrieval hash");
assert.equal(firstReading.summaryClaims.length,4,"four attributed debate-summary points");
for(const claim of [firstReading.procedure,...firstReading.summaryClaims]){
 assert(claim.references.length>0&&claim.references.every(ref=>Number.isInteger(ref.speechId)&&ref.speechId>0&&ref.speaker&&ref.startTimeEstonia.startsWith(firstReading.eventDate)),"named and dated speech references for each claim");
}
const register=JSON.parse(readFileSync("public/data/outreach-2026-12-16.json","utf8"));
const decemberReplies=["lahe","toomast"].map(name=>
 JSON.parse(readFileSync(`research/chickens-no-cages/reply-${name}-2026-12-07.json`,"utf8"))
);
const published=[...replies.replies,...decemberReplies];
assert.equal(register.originalExcerpts,replies.replies.length);
assert.equal(register.decemberSummaries,decemberReplies.length);
assert.equal(new Set(published.map(r=>r.name)).size,published.length,"no duplicate respondents");
assert.equal(new Set(published.map(r=>r.id)).size,published.length,"no duplicate public anchors");
assert.equal(published.length,register.reviewedPublishedReplies);
assert.equal(published.length+register.newRepliesPendingReview,register.distinctRepliesRecorded);
assert.equal(register.distinctRepliesRecorded+register.noReplyRecorded,register.distinctMembersContacted);
assert.equal(register.distinctMembersContacted,members.length);
assert.equal(register.original.sent+register.reminders.sent+register.christmas.sent,register.totalDispatches);
for(const reply of decemberReplies){
 assert(members.some(m=>m.name===reply.name),"respondent in the original group");
 assert.equal(reply.kind,"correspondence_paraphrase");
 assert.equal(reply.date,register.christmas.date);
 assert(reply.date <= reply.publishedAt && reply.publishedAt <= register.checkedAt);
 assert.equal(reply.bill,"970 SE");
 for(const locale of ["en","et","zh-TW"]){
  const copy=reply.copy[locale];
  assert(copy.label && copy.body.includes("2035") && !/@|https?:|Message-ID/i.test(copy.body));
 }
}
const replyByName=new Map(replies.replies.map(reply=>[reply.name,reply]));
assert.equal(replyByName.size,replies.replies.length,"one counted reply per distinct member");
assert.equal(new Set(replies.replies.map(reply=>reply.id)).size,replies.replies.length,"unique public reply anchors");
for(const reply of replies.replies){
 assert(members.some(member=>member.name===reply.name),"reply attributed to a current member");
 assert(/^\d{4}-\d{2}-\d{2}$/.test(reply.date)&&reply.date<=replies.reviewedAt,"dated and reviewed reply");
 assert(reply.paragraphs.length>0&&reply.paragraphs.every(paragraph=>typeof paragraph==="string"&&paragraph.trim()),"substantive reply excerpt");
 assert(!/[<>@]|In-Reply-To:|Message-ID:|https:\/\/mail\.google\.com/.test(reply.paragraphs.join(" ")),"no mail headers, addresses or markup in public excerpts");
}
assert.equal(members.length,101,"101 official current MPs");
assert.equal(audit.people.length,101,"101 historical speech-audit entries");
assert.equal(campaign.members.length,101,"101 checked current members");
assert.equal(campaign.sentCopiesVerified,101,"sent copies individually verified");
const current=new Map(campaign.members.map(x=>[x.officialMemberUuid,x]));
assert.equal(new Set(members.map(x=>x.name)).size,101,"member names unique");
const official=new Map(audit.people.map(x=>[x.name,x]));
const isSafe=(url)=>{let u=new URL(url);return u.protocol==="https:"&&(/(^|\.)riigikogu\.ee$|(^|\.)err\.ee$|(^|\.)valitsus\.ee$|(^|\.)sotsid\.ee$/).test(u.hostname)};
let withExcerpt=0,withQuoted=0,issueExcerpt=0,nonIssue=0,additionalExternal=0,membershipRecords=0;
for(const member of members){
 const x=official.get(member.name);
 const person=current.get(member.parliamentarySource?.officialMemberUuid);
 assert(person,"current member identity "+member.name);
 assert.equal(member.name,person.name,"current official name");
 const membershipRecord=member.publicResearch?.verifiedAttribution==="official_membership_record";
 if(membershipRecord){
  membershipRecords++;
  assert.equal(member.name,"Toomas Järveoja");
  assert.equal(member.quote,null,"membership is not a personal policy quote");
  assert.equal(member.parliamentarySource.recordedSpeechesIn2026,undefined,"unknown speech count is not fabricated");
  assert.equal(member.publicResearch.source,campaign.officialRoster);
 }else{
  assert(x,"historical source must match "+member.name);
  assert.equal(member.parliamentarySource?.officialMemberUuid,x.uuid,"official member id "+member.name);
  assert.equal(member.parliamentarySource?.recordedSpeechesIn2026,x.parliamentaryInterventions);
 }
 assert(isSafe(member.parliamentarySource.officialRoster),"official roster source");
 const research=member.publicResearch;
 assert(research&&research.excerpt&&research.source&&research.sourceTitle&&research.date,"attributable speech record "+member.name);
 assert(isSafe(research.source),"approved research source host "+member.name);
 assert(research.excerpt.length < 420,"short non-wholesale research excerpt "+member.name);
 assert(!research.excerpt.includes("<script"),"no HTML markup in public snippet");
 if(membershipRecord){
  assert.equal(research.excerptReview,"membership_record_paraphrase_not_personal_statement");
 }else if(x.parliamentaryInterventions>0){
  const candidates=[x.highestRelevant,x.otherParliamentaryExcerpt,...x.topicCandidates].filter(Boolean);
  assert(candidates.some(y=>y.excerpt===research.excerpt && y.source===research.source && y.date===research.date),"research matches an official speech event "+member.name);
  assert.equal(research.verifiedAttribution,"official_named_public_speech");
 } else{
  additionalExternal++;
  assert.equal(research.verifiedAttribution,"official_published_individual_statement");
  assert(["Hanno Pevkur","Andres Sutt"].includes(member.name),"only expected special cited individuals");
 }
 withExcerpt++;
 if(member.quote){
  withQuoted++;
  assert(isSafe(member.quote.source),"reviewed quote source host "+member.name);
  assert(member.quote.text.length>20,"substantive named quote "+member.name);
  assert(member.quote.date,"date included");
  if(member.quote.source.includes("stenogrammid.riigikogu.ee")){
   assert(x.topicCandidates.some(c=>c.excerpt===member.quote.text&&c.date===member.quote.date&&c.source===member.quote.source),"checked official transcript quote "+member.name);
  }
 }
 if(["cage_bill_debate","laying_hen_cages"].includes(research.category))issueExcerpt++;
 else nonIssue++;
 const reply=replyByName.get(member.name);
 assert.equal(member.outreach.status,reply?"replied":"contacted","reply status requires a separately verified reply");
 assert.equal(member.outreach.contactedAt,person.contactedAt,"contact date matches verified send");
 assert.equal(member.outreach.repliedAt,reply?.date??null,"reply date matches the reviewed correspondence record");
}
assert.equal(withExcerpt,101);
assert.equal(additionalExternal,2);
assert.equal(membershipRecords,1);
assert.equal(withQuoted,20);
assert.equal(issueExcerpt+nonIssue,101);
const summary={members:members.length,individualPublicExcerpts:withExcerpt,sourceCheckedQuoted:withQuoted,topicRelatedSpeechExcerpts:issueExcerpt,otherSpeechExcerpts:nonIssue,fallbackExternalStatements:additionalExternal,membershipRecords,contacted:members.filter(m=>m.outreach.status!=="not_contacted").length,novemberReplies:members.filter(m=>m.outreach.status==="replied").length,replies:published.length,noReply:register.noReplyRecorded};
console.log("PUBLIC_RESEARCH_VALIDATION",JSON.stringify(summary));
