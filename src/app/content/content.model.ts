/** 網站唯一的資料來源；之後的區塊（工作經歷、作品…）依序加在這裡。 */
export interface SiteContent {
  readonly profile: Profile;
  /** 資料順序不影響顯示：頁面依期間由新到舊排列。 */
  readonly experiences: readonly Experience[];
}

/** 抬頭與列印版抬頭使用的基本資料。刻意不含地點與求職條件。 */
export interface Profile {
  readonly name: string;
  readonly englishName: string;
  readonly title: string;
  readonly positioning: string;
  readonly email: string;
  readonly githubUsername: string;
  /** 未提供時頁面不顯示照片，也不留空框。 */
  readonly portrait?: Portrait;
  /** 只給列印版抬頭使用（見 ticket 13）；未設定時列印版不顯示網址。 */
  readonly siteUrl?: string;
}

export interface Portrait {
  readonly src: string;
  readonly alt: string;
}

/** 一段受僱工作；成果掛在所屬的工作經歷底下。 */
export interface Experience {
  readonly company: string;
  readonly title: string;
  /** `YYYY-MM`。 */
  readonly startMonth: string;
  /** `YYYY-MM`；未設定代表仍在職，頁面顯示「至今」。 */
  readonly endMonth?: string;
  /** 資料順序不影響顯示：頁面依亮點排序排列。 */
  readonly achievements: readonly Achievement[];
}

/** 在某段工作經歷中達成的貢獻。目前只有定性成果；帶數字的成果與證據見 ticket 04。 */
export interface Achievement {
  /** 亮點排序：數字越小越前面，決定成果在工作經歷內的顯示順序。 */
  readonly highlightRank: number;
  readonly title: string;
  /** 白話的結果摘要，顯示在標題下方。 */
  readonly summary: string;
  /** 時間軌上顯示的時間，例如 `2026-07～09`、`2026 下半年起`。 */
  readonly period: string;
  /** 只有「知識分享與團隊影響力」這類成果才有；演講不是獨立的內容類別。 */
  readonly talks?: readonly Talk[];
}

/** 成果底下的演講或分享；目前都是公司內部場合，頁面一律標示「公司內部」。 */
export interface Talk {
  readonly title: string;
  readonly venue: string;
  readonly date: string;
  /** 例如「聽眾多為非技術同仁」。 */
  readonly note?: string;
}
