/** 網站唯一的資料來源；之後的區塊（工作經歷、作品…）依序加在這裡。 */
export interface SiteContent {
  readonly profile: Profile;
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
