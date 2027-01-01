import type { CivicLocale } from "./chicken-locales";
import { chickenCampaignCopy } from "./chicken-campaign-copy";
import firstReading from "../research/chickens-no-cages/first-reading-970-2026-11-12.json";
import legislation from "../research/chickens-no-cages/legislation-2026-12-08.json";

type Localized = Record<CivicLocale, string>;
export const chickenLegislationChecked = legislation.checkedAt;
export const chickenFirstReading = firstReading;
export const chickenLegislativeSources = {
  bill828: "https://www.riigikogu.ee/tegevus/eelnoud/e5671f5a-d571-4fcb-96d5-cd2afd5734c4/loomakaitseseaduse-muutmise-seadus/",
  bill970: "https://www.riigikogu.ee/tegevus/eelnoud/17d85189-4af5-4c62-bddb-becd8b3c01f3/loomakaitseseaduse-muutmise-seadus/",
  minutes: "https://www.riigikogu.ee/tegevus/dokumendiregister/dokument/2e5fed35-e084-4f40-98e2-8ead948e3529/",
  minutesCopy: "https://dokumendiregistrid.karlerss.com/dokumendid/1168780/maek-protokoll-19102026",
  minutes26October: "https://api.riigikogu.ee/api/files/e66d9772-10cf-4bef-819a-083a2a399fd5/download",
  agenda: "https://www.riigikogu.ee/pressiteated/riigikogu-eelinfo-26-oktoobrist-1-novembrini-2/",
  welfare899: "https://www.riigikogu.ee/pressiteated/riigikogu-tugevdab-loomade-heaolu-kaitset-ja-jarelevalvet/",
  proposal: "https://api.riigikogu.ee/api/files/cd7e1299-ea87-45d8-9c96-14378402ae1b/download"
} as const;

export type LegislativeDevelopment = {
  id: string;
  eventDate: string;
  publishedAt?: string;
  kind: "status_snapshot" | "procedural_vote" | "agenda_listing" | "different_bill";
  description: Localized;
  source: string;
  copy?: string;
  additionalSource?: string;
};

export const chickenLegislativeDevelopments: LegislativeDevelopment[] = [
  {
    id: "970-status-2026-12-08", eventDate: "2026-12-08", kind: "status_snapshot",
    description: {
      en: chickenCampaignCopy.en.legislation,
      et: chickenCampaignCopy.et.legislation,
      "zh-TW": chickenCampaignCopy["zh-TW"].legislation
    }, source: chickenLegislativeSources.bill970, additionalSource: legislation.committeeSchedule.source
  },
  {
    id: "970-first-reading-proposal-2026-10-26", eventDate: "2026-10-26", kind: "status_snapshot",
    description: {
      en: "On 26 October, the Rural Affairs Committee proposed 11 November for the first reading of 970 SE and appointed Urmas Kruuse rapporteur. This is a proposed date.",
      et: "26. oktoobril tegi maaelukomisjon ettepaneku võtta 970 SE esimesele lugemisele 11. novembril ning määras ettekandjaks Urmas Kruuse. See on komisjoni pakutud kuupäev.",
      "zh-TW": "10 月 26 日，農村事務委員會建議於 11 月 11 日對 970 SE 進行一讀，並指定 Urmas Kruuse 為報告人。此日期仍屬委員會的提議。"
    }, source: chickenLegislativeSources.minutes26October
  },
  {
    id: "828-status-2026-11-13", eventDate: "2026-11-13", kind: "status_snapshot",
    description: {
      en: "828 SE remains at the second-reading stage, with its first reading completed. That label is not evidence that the second reading has taken place.",
      et: "828 SE on teise lugemise etapis; esimene lugemine on lõpetatud. See märge ei kinnita, et teine lugemine oleks juba toimunud.",
      "zh-TW": "828 SE 仍列於二讀階段，一讀已完成。列入此階段不代表二讀已實際舉行。"
    }, source: chickenLegislativeSources.bill828
  },
  {
    id: "970-agenda-2026-10-26", eventDate: "2026-10-26", publishedAt: "2026-10-23", kind: "agenda_listing",
    description: {
      en: "The official weekly programme listed 970 SE for the Rural Affairs Committee on 26 October at 11:10. This establishes a scheduled agenda item, not a completed hearing, vote or plenary date.",
      et: "Ametlik eelinfo nägi 970 SE arutelu ette maaelukomisjoni 26. oktoobri kell 11.10 algaval istungil. Päevakorrakirje ei kinnita arutelu toimumist, otsust ega täiskogu kuupäeva.",
      "zh-TW": "官方週議程將 970 SE 列入 10 月 26 日 11:10 的農村事務委員會會議。這只能確認原定議程，不能證明已完成審議、表決或訂定院會日期。"
    }, source: chickenLegislativeSources.agenda
  },
  {
    id: "899-adopted-2026-10-21", eventDate: "2026-10-21", publishedAt: "2026-10-21", kind: "different_bill",
    description: {
      en: "Parliament adopted 899 SE, a different animal-welfare measure. The press service attributed to Urmas Kruuse the view that welfare needs clear requirements as well as goodwill. This is a reported paraphrase, not a verbatim quote, and it does not show his position on the hen-cage bills.",
      et: "Riigikogu võttis vastu teist loomakaitseküsimust käsitleva 899 SE. Pressiteenistus kirjeldas Urmas Kruuse seisukohta, et loomade heaolu vajab heale tahtele lisaks selgeid nõudeid. See on vahendatud kokkuvõte, mitte sõnasõnaline tsitaat ega tõend tema suhtumisest puurikanade eelnõudesse.",
      "zh-TW": "國會通過了另一項動物福利法案 899 SE。新聞稿將「除了善意，也需要明確規範」的觀點歸於 Urmas Kruuse。這是新聞稿轉述，不是逐字引言，也不代表他對蛋雞籠飼法案的立場。"
    }, source: chickenLegislativeSources.welfare899
  },
  {
    id: "828-agenda-motion-2026-10-19", eventDate: "2026-10-19", publishedAt: "2026-10-26", kind: "procedural_vote",
    description: {
      en: "Minutes record Anti Allas proposing to add 828 SE to that week's work programme. Allas and Kalev Stoicescu voted for; Urmas Kruuse, Maido Ruusmann and Andrus Seeme voted against. Kruuse referred to scheduling 970 SE the following week. This was a procedural agenda vote, not a vote on banning cages. Minutes were registered on 26 October.",
      et: "Protokolli järgi tegi Anti Allas ettepaneku lisada 828 SE nädala töökavasse. Poolt olid Allas ja Kalev Stoicescu; vastu Urmas Kruuse, Maido Ruusmann ja Andrus Seeme. Kruuse viitas 970 SE järgmise nädala päevakorda võtmisele. See oli töökava menetlushääletus, mitte puurispidamise keelustamise hääletus. Protokoll registreeriti 26. oktoobril.",
      "zh-TW": "紀錄顯示 Anti Allas 提議把 828 SE 納入當週工作議程。Allas、Kalev Stoicescu 贊成；Urmas Kruuse、Maido Ruusmann、Andrus Seeme 反對。Kruuse 提到下週排入 970 SE。這是議程程序表決，不是對禁籠政策的表決。會議紀錄於 10 月 26 日登錄。"
    }, source: chickenLegislativeSources.minutes, copy: chickenLegislativeSources.minutesCopy
  }
];

export const chickenProcessParticipants: Readonly<Record<string, "for" | "against" | "absent">> = {
  "Anti Allas": "for", "Kalev Stoicescu": "for", "Urmas Kruuse": "against",
  "Maido Ruusmann": "against", "Andrus Seeme": "against", "Siim Pohlak": "absent"
};

export const chickenLatestCopy: Record<CivicLocale, {
  heading: string; checked: string; eventDate: string; publication: string; source: string; copy: string;
  dates: string; memberHeading: string; motionFor: string; motionAgainst: string; absent: string; caveat: string; kruuse: string;
}> = {
  en: {
    heading: "Latest verified legislative developments", checked: "Legislation checked", eventDate: "Event / check", publication: "Published / registered",
    source: "Official source ↗", copy: "Readable minutes copy ↗",
    dates: chickenCampaignCopy.en.provisions,
    memberHeading: "Recent documented activity", motionFor: "Voted to add discussion of 828 SE to the weekly work programme on 19 October 2026.",
    motionAgainst: "Voted against adding discussion of 828 SE to that week's work programme on 19 October 2026.",
    absent: "Recorded absent from the 19 October committee meeting. No vote or opinion is inferred.",
    caveat: "Procedural agenda decision only, not a vote for or against a cage ban. Minutes registered 26 October. Kruuse referred to scheduling 970 SE the following week.",
    kruuse: "On 21 October, a Riigikogu press release about the separate bill 899 SE paraphrased Kruuse's view that animal welfare needs clear rules alongside goodwill. Not a verbatim quotation or a position on 970 SE."
  },
  et: {
    heading: "Viimased kontrollitud menetlusandmed", checked: "Menetluse seis kontrollitud", eventDate: "Sündmus / kontroll", publication: "Avaldatud / registreeritud",
    source: "Ametlik allikas ↗", copy: "Protokolli loetav koopia ↗",
    dates: chickenCampaignCopy.et.provisions,
    memberHeading: "Hiljutine dokumenteeritud tegevus", motionFor: "Hääletas 19. oktoobril 2026 selle poolt, et lisada 828 SE arutelu nädala töökavasse.",
    motionAgainst: "Hääletas 19. oktoobril 2026 selle vastu, et lisada 828 SE arutelu selle nädala töökavasse.",
    absent: "19. oktoobri komisjoniistungi protokollis märgitud puudujaks. Sellest ei järeldata häält ega seisukohta.",
    caveat: "See oli töökava puudutav menetlusotsus, mitte puurispidamise keelustamise hääletus. Protokoll registreeriti 26. oktoobril. Kruuse viitas 970 SE arutamisele järgmisel nädalal.",
    kruuse: "21. oktoobri Riigikogu pressiteade vahendas teist eelnõu, 899 SE-d käsitledes Kruuse seisukohta, et loomade heaolu vajab heale tahtele lisaks selgeid nõudeid. See pole sõnasõnaline tsitaat ega seisukoht 970 SE kohta."
  },
  "zh-TW": {
    heading: "最新已核實的立法進展", checked: "立法資料查核日", eventDate: "事件／查核日期", publication: "發布／登錄日期",
    source: "官方來源 ↗", copy: "會議紀錄可讀副本 ↗",
    dates: chickenCampaignCopy["zh-TW"].provisions,
    memberHeading: "近期有紀錄的行動", motionFor: "於 2026 年 10 月 19 日贊成把 828 SE 討論納入當週工作議程。",
    motionAgainst: "於 2026 年 10 月 19 日反對把 828 SE 討論納入該週工作議程。",
    absent: "10 月 19 日委員會紀錄列為缺席。不據此推定任何投票或立場。",
    caveat: "僅為議程程序決定，不是對禁籠政策的表決。紀錄於 10 月 26 日登錄。Kruuse 提到下週安排 970 SE。",
    kruuse: "10 月 21 日國會新聞稿在討論另一法案 899 SE 時，轉述 Kruuse 認為動物福利需要善意之外的明確規範。這不是逐字引言，也不是對 970 SE 的立場。"
  }
};
