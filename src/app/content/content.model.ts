/** 網站唯一的資料來源；之後的區塊（工作經歷、作品…）依序加在這裡。 */
export interface SiteContent {
  readonly profile: Profile;
  /** 資料順序不影響顯示：頁面依期間由新到舊排列。 */
  readonly experiences: readonly Experience[];
  /** 陣列順序就是顯示順序；新增或移除一個作品只需要改這裡。 */
  readonly projects: readonly Project[];
  /** 每一層都要列；資料裡的順序不影響顯示，頁面依固定順序排列。 */
  readonly skills: Readonly<Record<SkillTier, readonly string[]>>;
  /** 陣列順序就是顯示順序。 */
  readonly certifications: readonly Certification[];
  /** 陣列順序就是顯示順序。 */
  readonly education: readonly Education[];
  /** 關於我的主體；陣列順序就是顯示順序（由早到晚）。 */
  readonly growthStory: readonly GrowthStage[];
  /** 陣列順序就是顯示順序。 */
  readonly workingPrinciples: readonly WorkingPrinciple[];
  /** 關於我的結尾段落：「先深再廣」的前後呼應。 */
  readonly closing: string;
}

/** 一條工作方式：短標題做成貼紙，一句說明放在紙片上（撞色上只放短標籤）。 */
export interface WorkingPrinciple {
  /** 例如「先量測再優化」。 */
  readonly title: string;
  /** 一句話說明。 */
  readonly detail: string;
}

/** 成長歷程的一個階段：一段白話敘事，底下附 commit 風格的里程碑。 */
export interface GrowthStage {
  /** 例如 `2021–22`、`2026`。 */
  readonly years: string;
  readonly title: string;
  /** 白話敘事；不重複列出工作經歷裡的每項成果。 */
  readonly story: string;
  /** 陣列順序就是顯示順序。 */
  readonly milestones: readonly Milestone[];
}

/** 里程碑的種類：帶數字的里程碑必須指向一項帶證據的成果，定性里程碑不能有數字。 */
export enum MilestoneKind {
  Metric = 'metric',
  Qualitative = 'qualitative',
}

/**
 * 成長歷程裡的一筆里程碑。和成果一樣用 discriminated union 表達「數字要有出處」：
 * 帶數字卻沒有指向成果、或定性里程碑指向成果，都會編譯失敗（見 content.model.spec.ts）。
 * 指向的成果存在且帶證據，由真實內容完整性測試檢查。
 */
export type Milestone = MetricMilestone | QualitativeMilestone;

/** 摘要帶數字的里程碑；畫面上連到對應成果的錨點，讀者可以去看證據。 */
export interface MetricMilestone extends MilestoneBase {
  readonly kind: MilestoneKind.Metric;
  /** 對應成果的 `id`，該成果必須是帶數字、附證據的成果。 */
  readonly achievementId: string;
}

/** 只有定性描述的里程碑；摘要不寫數字，也不連到成果。 */
export interface QualitativeMilestone extends MilestoneBase {
  readonly kind: MilestoneKind.Qualitative;
  readonly achievementId?: never;
}

interface MilestoneBase {
  /** commit 風格的標籤，例如 `perf(calendar)`。 */
  readonly label: string;
  /** 白話摘要，接在標籤右邊。 */
  readonly summary: string;
  /** `YYYY-MM` 或 `YYYY`；跨一段期間時寫範圍（`2026-09～11`、`2021–22`）。2026 的里程碑寫到月份。 */
  readonly date: string;
}

/** 附官方驗證連結的證照，讓讀者自己確認真實且仍有效。 */
export interface Certification {
  readonly name: string;
  /** 測驗代號，例如 `AI-102`；寫在票根的存根上。 */
  readonly examCode: string;
  /** `YYYY-MM`。 */
  readonly earnedMonth: string;
  /** `YYYY-MM`。 */
  readonly expiresMonth: string;
  /** 發證單位的官方驗證頁。 */
  readonly verificationUrl: string;
}

export interface Education {
  readonly school: string;
  readonly department: string;
  readonly startYear: number;
  readonly endYear: number;
}

/** 技能分層，依熟練度區分深度與廣度。 */
export enum SkillTier {
  Core = 'core',
  Familiar = 'familiar',
  DevOpsAndTools = 'devops-and-tools',
  Growing = 'growing',
}

/** 工作以外由本人建立、可以公開展示的東西；不是公司的專案（用在公司開發的工具放工作經歷）。 */
export interface Project {
  readonly title: string;
  /** 一兩句話說明它是什麼、展示了什麼。 */
  readonly description: string;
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

/** 成果的種類：帶數字的成果必須附證據，定性成果不能有數字。 */
export enum AchievementKind {
  Metric = 'metric',
  Qualitative = 'qualitative',
}

/**
 * 在某段工作經歷中達成的貢獻。用 discriminated union 表達「沒有證據就不能有數字」：
 * 帶數字的成果少了證據、或定性成果帶了數字，都會編譯失敗（見 content.model.spec.ts）。
 */
export type Achievement = MetricAchievement | QualitativeAchievement;

/** 有數字、附證據的成果；畫面上顯示標價籤與證據標籤。 */
export interface MetricAchievement extends AchievementBase {
  readonly kind: AchievementKind.Metric;
  /** 至少一組；一項成果可以有多組數字（例如行事曆的初始載入與互動）。 */
  readonly metrics: readonly [Metric, ...Metric[]];
  readonly evidence: Evidence;
}

/** 只有文字描述的成果；欄位設成 `never`，帶了數字或證據就編譯失敗。 */
export interface QualitativeAchievement extends AchievementBase {
  readonly kind: AchievementKind.Qualitative;
  readonly metrics?: never;
  readonly evidence?: never;
}

/** 標價籤上的一組數字：優化前 → 優化後與幅度。 */
export interface Metric {
  /** 例如「初始載入」。 */
  readonly label: string;
  /** 例如「約 1 分鐘以上」。 */
  readonly before: string;
  /** 優化後的數字用 Bungee 顯示，它只排得了數字，所以數值和單位分開存。 */
  readonly after: MetricValue;
  /** 幅度，例如「縮短約 96%」「每衝刺省下約 1 小時人力」。 */
  readonly change: string;
}

export interface MetricValue {
  /** 只放數字與標點；Bungee 沒有全形「～」，範圍用「–」，例如 `25–30`。 */
  readonly value: string;
  /** 例如「秒」「毫秒」「分鐘」，用宋體顯示。 */
  readonly unit: string;
}

/** 支撐數字的證據；優化前後的數值在 `MetricAchievement.metrics`。 */
export interface Evidence {
  /** 資料量或測試條件。 */
  readonly condition: string;
  readonly method: string;
  /**
   * 本人與團隊的分工界線，只在確實有團隊分工時填。
   * 全部由本人完成的成果不填，也不另外標「獨立完成」：寫上去的每段文字都要是加分項。
   */
  readonly teamSplit?: string;
}

interface AchievementBase {
  /**
   * 穩定的錨點 id（英文 kebab-case），在全部成果中不重複；成長歷程的里程碑用它連過來，
   * 展開列的 id 也用它組成。公開後不要改，改了會讓外部連到這項成果的網址失效。
   */
  readonly id: string;
  /** 亮點排序：數字越小越前面，決定成果在工作經歷內的顯示順序；在全部成果中不重複。 */
  readonly highlightRank: number;
  readonly title: string;
  /** 白話的結果摘要，顯示在標題下方。 */
  readonly summary: string;
  /** 時間軌上顯示的時間，例如 `2026-07～09`、`2026 下半年起`。 */
  readonly period: string;
  /** 「怎麼做到的」展開列的文字；帶數字與定性成果都可以有，沒填就不顯示這列。 */
  readonly howItWasDone?: string;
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
