/** 網站唯一的資料來源：主頁各區塊與三篇案例研究的全部內容。 */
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
  /** 行事曆效能優化的案例研究頁。 */
  readonly calendarCaseStudy: CalendarCaseStudy;
  /** Agent 工作流的案例研究頁。 */
  readonly agentWorkflowCaseStudy: AgentWorkflowCaseStudy;
  /** 共用套件發版與 hotfix 自動化的案例研究頁。 */
  readonly releasePipelineCaseStudy: ReleasePipelineCaseStudy;
}

/**
 * 共用套件發版與 hotfix 自動化的案例研究，頁面依序是：抬頭（結論、規模、標價籤）→ 每條 pipeline 一個 tab → 判斷。
 * 兩條 pipeline 的判斷相同，放在 tab 外面共用。內容取自 pipeline 原始檔與使用指南，去識別化。
 */
export interface ReleasePipelineCaseStudy {
  readonly title: string;
  /** 連結預覽的摘要（meta description、og:description）。 */
  readonly description: string;
  /** 抬頭的結論，每條 pipeline 一段；陣列順序就是顯示順序。 */
  readonly ledes: readonly string[];
  /** 抬頭的規模數字，陣列順序就是顯示順序。 */
  readonly scale: readonly ScaleFigure[];
  /** 抬頭的標價籤（例行發版的人工投入）；量測條件在主頁這項成果的量測說明。 */
  readonly result: Metric;
  /** 陣列順序就是 tab 順序。 */
  readonly pipelines: readonly PipelineWalkthrough[];
  readonly judgement: PipelineJudgement;
}

/** 規模數字，例如「5 個共用套件」：數字用粗體大字，所以和說明分開存。 */
export interface ScaleFigure {
  readonly value: string;
  readonly label: string;
}

/** 一條 pipeline：一個 tab，內容是流程（說明＋流程圖）與做法。 */
export interface PipelineWalkthrough {
  /** tab 上的名稱，例如「例行發版」。 */
  readonly tabLabel: string;
  /** 卡片標題，寫分支，例如「dev → testing」；流程名稱已經在 tab 上。 */
  readonly heading: string;
  /** 執行條件，例如「每個衝刺一次・最多 5 個套件」。 */
  readonly condition: string;
  /** 流程說明，一段。 */
  readonly flowText: string;
  readonly flow: PipelineFlow;
  /** 陣列順序就是顯示順序。 */
  readonly practices: readonly PipelinePractice[];
}

/**
 * 流程圖：由上而下一列一列排，列與列之間畫向下箭頭。
 * 一列是單一步驟，或是一組框起來的步驟（同時跑或依序）。
 */
export interface PipelineFlow {
  /** 流程圖的無障礙名稱，例如「例行發版的流程」。 */
  readonly label: string;
  readonly rows: readonly FlowRow[];
}

export type FlowRow = FlowStepRow | FlowGroupRow;

export enum FlowRowKind {
  Step = 'step',
  Group = 'group',
}

interface FlowRowBase {
  /** 進入這一列的箭頭旁的說明，例如「全部通過才往下」；沒填就只畫箭頭。 */
  readonly entryNote?: string;
}

export interface FlowStepRow extends FlowRowBase {
  readonly kind: FlowRowKind.Step;
  readonly step: FlowStep;
}

/** 一組框起來的步驟：每條泳道由上而下排，泳道之間同時跑或依序（依序時泳道之間畫向右箭頭）。 */
export interface FlowGroupRow extends FlowRowBase {
  readonly kind: FlowRowKind.Group;
  /** 框左上角的標籤，例如「同時跑」「預檢・同時跑」。 */
  readonly label: string;
  readonly arrangement: FlowArrangement;
  readonly lanes: readonly FlowLane[];
}

export enum FlowArrangement {
  Parallel = 'parallel',
  Sequential = 'sequential',
}

export interface FlowLane {
  /** 泳道名稱，例如「有改動才發佈的套件 ×3」；沒填就不顯示。 */
  readonly name?: string;
  readonly steps: readonly FlowStep[];
}

/** 步驟的種類：發佈正式版（收不回）用墨底強調，人工步驟用虛框。 */
export enum FlowStepKind {
  Automated = 'automated',
  Release = 'release',
  Manual = 'manual',
}

export interface FlowStep {
  readonly label: string;
  readonly kind: FlowStepKind;
  /** 方塊裡的小字補充，例如「只建置」。 */
  readonly note?: string;
}

/** 一項做法：粗體標題、一兩句說明，有示意 YAML 時收在預設收合的展開列。 */
export interface PipelinePractice {
  readonly title: string;
  readonly text: string;
  /** 自己重寫的通用示意 YAML；頁面一律標示「示意」。 */
  readonly codeSamples?: readonly CodeSample[];
}

/** 判斷：一句前提，接著幾列粗體開頭的短句。 */
export interface PipelineJudgement {
  readonly label: string;
  readonly heading: string;
  readonly intro: string;
  /** 陣列順序就是顯示順序。 */
  readonly points: readonly JudgementPoint[];
}

export interface JudgementPoint {
  readonly title: string;
  readonly text: string;
}

/**
 * Agent 工作流的案例研究，頁面依序是：抬頭（結論、關卡流程概覽）→ 六道關卡 → 實戰紀錄 → 持續優化 → 本站附註。
 * 內容取自實際使用紀錄並去識別化；「它防止的失敗」只寫真實發生過的狀況，不虛構執行過程。
 */
export interface AgentWorkflowCaseStudy {
  readonly title: string;
  /** 連結預覽的摘要（meta description、og:description）。 */
  readonly description: string;
  /** 一句話結論，放在標題下方。 */
  readonly lede: string;
  /** 陣列順序就是流程順序（調查 → 規格 → 核准 → 實作 → 審查 → 交付）；抬頭列名稱當概覽，下方逐一展開。 */
  readonly gates: readonly WorkflowGate[];
  readonly fieldRecord: FieldRecord;
  /** 持續優化段的一句開場，說明規則是一路補上的。 */
  readonly ruleOriginsIntro: string;
  /** 持續優化的對照表：碰到的狀況 → 補上的規則（含研究其他做法後的改寫）；陣列順序就是顯示順序。 */
  readonly ruleOrigins: readonly RuleOrigin[];
  /** 「本站也是用 Agent 工作流開發的」附註。 */
  readonly siteNote: string;
}

/** 一道關卡：規則、它防止的失敗、示意片段。 */
export interface WorkflowGate {
  /** 例如「調查」。 */
  readonly name: string;
  readonly rule: string;
  /** 只寫真實發生過的狀況。 */
  readonly failurePrevented: string;
  /** 自己重寫、去識別化的規則片段；頁面一律標示「示意」。 */
  readonly snippet: CodeSample;
}

/** 實戰紀錄：怎麼用、怎麼分享給團隊，以及幾個帶來效果的實際案例。 */
export interface FieldRecord {
  readonly intro: string;
  /** 只放能當加分項的案例；陣列順序就是顯示順序。 */
  readonly cases: readonly FieldCase[];
}

/** 一個實際案例：情境與效果。 */
export interface FieldCase {
  /** 例如「功能 Story」。 */
  readonly context: string;
  readonly outcome: string;
}

/** 對照表的一列：碰到的狀況 → 補上的規則。 */
export interface RuleOrigin {
  readonly failure: string;
  readonly rule: string;
}

/**
 * 行事曆效能優化的案例研究，頁面依序是：抬頭（結論、方法論）→ 各階段 → 判斷；另有「親手試試」tab 放 Demo。
 * 每個階段自成一張卡：結果（標價籤）→ 根因 → 做法，讀者一次只讀一個階段的完整故事。
 */
export interface CalendarCaseStudy {
  readonly title: string;
  /** 連結預覽的摘要（meta description、og:description）。 */
  readonly description: string;
  /** 一句話結論，放在標題下方。 */
  readonly lede: string;
  /** 方法論的步驟名稱，抬頭旁依序列出；細節由各階段展開。 */
  readonly methodology: readonly string[];
  /** 陣列順序就是顯示順序。 */
  readonly stages: readonly CaseStudyStage[];
  readonly judgement: JudgementSection;
  /** 抬頭下方「親手試試」tab 裡的 Demo。 */
  readonly demo: CalendarDemoContent;
}

/**
 * 行事曆案例研究「親手試試」tab 裡的 Demo：用 FullCalendar v6 和假資料重現優化前後，讀者自己切換、量測。
 * 數字依讀者的裝置而定，結果表標一張「示意」標籤，不和案例研究的正式數字混在一起。
 */
export interface CalendarDemoContent {
  /** 一句話說明怎麼操作，例如切換模式會重新量測、點日期會量回應。 */
  readonly instructions: string;
  /** 結果表標題，接在「示意」標籤後面，例如「量測結果（毫秒）」；後面由頁面接上約略筆數。 */
  readonly resultCaption: string;
  /** 每天的行程筆數，依視窗寬度分開設定；目前桌機與手機都和案例研究一致（約 2,100 筆）。 */
  readonly eventsPerDay: Readonly<Record<DemoViewport, number>>;
}

/** Demo 的筆數依視窗寬度分兩種；寬度 ≤860px（和版面的手機斷點一致）算手機。 */
export enum DemoViewport {
  Desktop = 'desktop',
  Mobile = 'mobile',
}

/** 一個優化階段：結果、根因（只有找到單一根因的階段有）與修正。 */
export interface CaseStudyStage {
  /** 例如「第一階段：初始渲染」；也是這張卡的無障礙名稱。 */
  readonly heading: string;
  /** 測試條件，例如「約 2,100 筆行程」。 */
  readonly condition: string;
  readonly result: Metric;
  readonly rootCause?: RootCause;
  /** 陣列順序就是顯示順序。 */
  readonly fixes: readonly CaseStudyFix[];
}

/** 根因：一段說明與圖解；圖解的說明文字併在說明後面。 */
export interface RootCause {
  readonly paragraphs: readonly string[];
  readonly diagram: ReflowDiagramContent;
}

/** 修正對象是否在自己掌控內：自己的程式碼從根本解決，第三方套件內部只能降低每次觸發的成本。 */
export enum FixScope {
  Controllable = 'controllable',
  ThirdParty = 'third-party',
}

/** 一項修正。 */
export interface CaseStudyFix {
  readonly title: string;
  readonly scope: FixScope;
  /** 單獨量得到的效果，例如「省下約 12 秒」；沒有單獨量測就不填。 */
  readonly saving?: string;
  readonly text: string;
  /** 自己重寫的通用示意程式碼，收在預設收合的展開列；頁面一律標示「示意」。 */
  readonly codeSamples?: readonly CodeSample[];
}

/** 判斷：為什麼不直接升級套件；`label` 是標題上方的短標籤。 */
export interface JudgementSection {
  readonly label: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

/** 強制 reflow 的圖解：三個步驟畫成 inline SVG；`description` 是頁面上可見的說明，也是圖的文字替代說明。 */
export interface ReflowDiagramContent {
  readonly title: string;
  readonly steps: readonly [ReflowStep, ReflowStep, ReflowStep];
  /** 回到第一步的循環箭頭旁的說明，例如「每個元件、每輪變更偵測」。 */
  readonly loopLabel: string;
  readonly description: string;
}

export interface ReflowStep {
  /** SVG 的文字不會換行，保持在 12 個字以內。 */
  readonly title: string;
  /** 補充說明，例如讀了哪些屬性；同樣不超過一行。 */
  readonly detail: string;
}

export interface CodeSample {
  /** 這段示意在說什麼，例如「Before：判斷寫成 template 上的方法」。 */
  readonly caption: string;
  readonly code: string;
}

/** 一條工作方式：短標題做成色塊膠囊，一句說明放在卡片上（色塊上只放短標籤）。 */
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
  /** 原始碼網址（例如 GitHub repo）；未填時卡片不顯示「看原始碼」連結。repo 公開後才填，避免出現壞連結。 */
  readonly sourceUrl?: string;
  /** 線上實際可用的網址（例如部署好的 Demo）；未填時卡片不顯示「Demo」連結。 */
  readonly demoUrl?: string;
}

/** 抬頭與列印版抬頭使用的基本資料。刻意不含地點與求職條件。 */
export interface Profile {
  readonly name: string;
  readonly englishName: string;
  readonly title: string;
  /**
   * 抬頭的定位句。年資不寫死（數字會過期），由頁面從最早一段工作經歷的開始月份算到今天、
   * 滿 12 個月算一年後帶進來。
   */
  readonly positioning: (careerYears: number) => string;
  /** 主頁連結預覽的摘要（meta description、og:description）；不寫年資，免得預覽裡的數字過期。 */
  readonly description: string;
  readonly email: string;
  readonly githubUsername: string;
  /** 未提供時頁面不顯示照片，也不留空框。 */
  readonly portrait?: Portrait;
  /** 列印版抬頭印出的網址，也是連結預覽 og:url、og:image 的絕對網址基準；未設定時兩者都不出現。 */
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
  /** 公司的產品，讓讀者知道在做什麼，例如「企業雲端辦公平台 UOF X（BPM、EIP、DMS）」；沒填就不顯示。 */
  readonly product?: string;
  /** `YYYY-MM`。 */
  readonly startMonth: string;
  /** `YYYY-MM`；未設定代表仍在職，頁面顯示「至今」。 */
  readonly endMonth?: string;
  /** 資料順序不影響顯示：頁面依亮點排序排列。 */
  readonly achievements: readonly Achievement[];
}

/** 成果的種類：帶數字的成果必須附證據與做法，定性成果不能有數字。 */
export enum AchievementKind {
  Metric = 'metric',
  Qualitative = 'qualitative',
}

/**
 * 在某段工作經歷中達成的貢獻。用 discriminated union 表達「沒有證據就不能有數字」：
 * 帶數字的成果少了證據、或定性成果帶了數字，都會編譯失敗（見 content.model.spec.ts）。
 */
export type Achievement = MetricAchievement | QualitativeAchievement;

/**
 * 有數字、附證據的成果；畫面上顯示標價籤，證據以量測說明接在「怎麼做到的」下面，
 * 所以做法必填。
 */
export interface MetricAchievement extends AchievementBase {
  readonly kind: AchievementKind.Metric;
  /** 至少一組；一項成果可以有多組數字（例如行事曆的初始載入與互動）。 */
  readonly metrics: readonly [Metric, ...Metric[]];
  readonly evidence: Evidence;
  readonly howItWasDone: string;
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
  /** 優化後的數字用粗體大字顯示，單位縮小跟在後面，所以數值和單位分開存。 */
  readonly after: MetricValue;
  /** 幅度，例如「縮短約 96%」「每衝刺省下約 1 小時人力」。 */
  readonly change: string;
  /**
   * 優化後不適合寫成數字時的說法，例如發版從約 60 分鐘人工變成「一鍵觸發」：寫成大大的 0 分鐘像在誇大。
   * 有填時，數字牌與量測表都用這段字取代 `after` 的數值與單位。
   */
  readonly afterText?: string;
}

export interface MetricValue {
  /** 只放數字與標點；範圍用半形「–」，和大字的字型一致，例如 `25–30`。 */
  readonly value: string;
  /** 例如「秒」「毫秒」「分鐘」，縮小顯示在數字後面。 */
  readonly unit: string;
}

export interface Headline {
  readonly text: string;
  readonly emphasis?: string;
}

/**
 * 支撐數字的證據；優化前後的數值在 `MetricAchievement.metrics`。
 * 畫面上在做法下面接成一句「量測：」加條件加量測方式，照寫的原樣連在一起，不另外加標點：
 * 每段自己帶結尾的「。」或「，」，像一般中文那樣讀，不用「；」硬接。
 */
export interface Evidence {
  /** 資料量或測試條件，結尾自己帶「。」或「，」，例如「約兩千多筆行程。」。 */
  readonly condition: string;
  /** 量測方式，結尾帶「。」，例如「用 DevTools Performance 量。」。 */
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
  /**
   * 成果式標題：有填時，卡片大標改寫成這句成果，專案名稱 `title` 變成上方小字；紙上仍印專案名稱。
   * `emphasis` 接在句尾、用強調色襯線字，放結果本身，例如「0.5 秒」「按一下」。
   */
  readonly headline?: Headline;
  /** 白話的結果摘要，顯示在標題下方；一張卡講兩種情境時用 `
` 換行，畫面上各自成段。 */
  readonly summary: string;
  /**
   * 時間軌上顯示的 commit 風格標籤，例如 `perf(calendar)`；成果依亮點排序而不是時間，所以不寫日期。
   * 和連到這項成果的成長歷程里程碑用同一個標籤，讀者從里程碑點過來時對得上。
   */
  readonly label: string;
  /** 「怎麼做到的」展開列的文字；帶數字的成果必填，定性成果沒填就不顯示這列。 */
  readonly howItWasDone?: string;
  /** 只有「知識分享與團隊影響力」這類成果才有；演講不是獨立的內容類別。 */
  readonly talks?: readonly Talk[];
  /** 有深入的案例研究時才填；展開列最後多一列連到案例研究頁。 */
  readonly caseStudy?: CaseStudyLink;
}

/** 案例研究頁的網址路徑（相對於網站根目錄）；路由表也用它定義，成果的連結和路由不會對不上。 */
export enum CaseStudyPath {
  CalendarPerformance = 'case-studies/calendar-performance',
  AgentWorkflow = 'case-studies/agent-workflow',
  ReleasePipeline = 'case-studies/release-pipeline',
}

/** 成果連到案例研究的那一列。 */
export interface CaseStudyLink {
  readonly path: CaseStudyPath;
  /** 例如「案例研究：15 秒花在哪裡」。 */
  readonly label: string;
}

/** 成果底下的演講或分享；目前都是公司內部場合，頁面一律標示「公司內部」。 */
export interface Talk {
  readonly title: string;
  readonly venue: string;
  readonly date: string;
  /** 例如「聽眾多為非技術同仁」。 */
  readonly note?: string;
}
