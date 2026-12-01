import {
  AchievementKind,
  CaseStudyPath,
  DemoViewport,
  FixScope,
  MilestoneKind,
  SiteContent,
  SkillTier,
} from './content.model';

// 內容只取自 notes/content/ 已確認的草稿，並遵守其去識別化規則（這個檔案會進公開 repo）。
export const siteContent: SiteContent = {
  profile: {
    name: '蘇志傑',
    englishName: 'Jay Su',
    title: 'Angular 前端工程師',
    positioning: (careerYears) =>
      `${careerYears} 年企業應用的 Angular 開發經驗，專注效能與可維護性，也把團隊的重複工作變成自動化流程。`,
    email: 'b10756052@gmail.com',
    githubUsername: 'b10756052',
    // 個人照試放中（2026-11-29），未定案；網站網址部署到 GitHub Pages 後再填。
    portrait: { src: 'portrait.jpg', alt: '大頭照' },
  },
  experiences: [
    {
      company: '一等一科技',
      title: 'Angular 前端工程師',
      product: '企業雲端辦公平台 UOF X（BPM、EIP、DMS）',
      startMonth: '2023-08',
      // 共用日期元件不列為成果，只在「工作方式」當例證。
      achievements: [
        {
          kind: AchievementKind.Metric,
          id: 'calendar-performance',
          highlightRank: 1,
          title: '行事曆效能優化與重構',
          summary:
            '找出共用元件在每次變更偵測都逼瀏覽器重算版面，2,100 筆行程的行事曆打開不用再等 15 秒；再用 OnPush 搭配 Signals 與閒置元件池，點日期格子也不再卡頓。',
          label: 'perf(calendar)',
          howItWasDone:
            '找出共用的文字截斷元件在每次變更偵測都讀取版面尺寸、逼瀏覽器反覆重算版面；自己的程式碼從根本修正，FullCalendar 內部的問題則降低每次觸發的成本。之後再重構頁面與元件的 effect，釐清觸發時機與職責。',
          caseStudy: { path: CaseStudyPath.CalendarPerformance, label: '案例研究：15 秒花在哪裡' },
          metrics: [
            {
              label: '初始載入',
              before: '15 秒',
              after: { value: '0.5', unit: '秒' },
              change: '縮短約 96%',
            },
            {
              label: '點選日期的回應',
              before: '1.75 秒',
              after: { value: '240', unit: '毫秒' },
              change: '縮短約 86%',
            },
          ],
          evidence: {
            condition: '初始載入以一個月約 70 筆 × 31 天計，點選日期時約 3,100 筆行程',
            method: '正式產品環境用 DevTools Performance 量測，Chrome、Edge、Firefox 都能重現',
          },
        },
        {
          kind: AchievementKind.Metric,
          id: 'release-branch-pipeline',
          highlightRank: 2,
          title: '共用套件切版與 hotfix 自動化',
          summary:
            '用 Azure Pipelines 把兩條手動流程改成平行的 stage。\n例行切版：每個衝刺要有人盯約 60 分鐘，現在按一下就在背景跑完。\nhotfix：升版、發佈、裝進使用端專案、寫版本紀錄一鍵完成，每次省下約 1 小時。',
          label: 'ci(pipeline)',
          howItWasDone:
            '先自動化每個衝刺必做、人工耗時最長的「開發 → 測試」切版，再接著完成 hotfix 切版。整理每個步驟的相依關係，把線性的手動流程改成平行的 stage；失敗時只重跑失敗的 stage，刻意禁止整條重跑，確保切版結果正確；用不佔用建置 agent 的方式呼叫檢查 API，並自動解析版號、寫入團隊 wiki 的版本紀錄。Hotfix 先平行預檢建置，全部通過才發佈，自動決定 patch 版號並裝進使用端專案。',
          metrics: [
            {
              label: '每次切版的人工投入',
              before: '約 60 分鐘',
              after: { value: '0', unit: '分鐘' },
              change: '每次切版省下約 1 小時人力',
            },
          ],
          evidence: {
            condition: '例行切版每個衝刺一次，hotfix 以一次發佈一個套件計',
            method:
              '人工投入是需要有人操作或盯著的時間，一鍵觸發後就能處理其他工作；例行切版的 pipeline 約跑 30 分鐘',
          },
        },
        {
          kind: AchievementKind.Metric,
          id: 'app-dev-build',
          highlightRank: 3,
          title: 'App 開發的打包流程自動化',
          summary:
            '每次異動程式碼到 App 上看到結果的等待時間少一半，重寫打包邏輯改用 watch 增量建置加自動壓縮，不用每次整包重建。修一個 bug 常要來回改好幾輪，每輪都只等一半，省下的時間跟著輪數累加。列入團隊 OKR 成果。',
          label: 'perf(build)',
          howItWasDone:
            '原本的腳本每次都刪掉建置結果、從頭完整建置再壓縮。改成兩個終端分工：一個用 Angular 的 watch 模式增量建置，改了程式碼就只重建有變的部分；另一個監看建置結果，有更新就自動壓縮並印出提示。',
          metrics: [
            {
              label: '每次改碼後的建置＋壓縮',
              before: '約 1 分鐘以上',
              after: { value: '25–30', unit: '秒' },
              change: '等待約減半',
            },
          ],
          evidence: {
            condition:
              'App 專案日常開發，從改完程式碼開始建置，到壓縮完成、能在模擬器或實機載入為止',
            method: '本機開發環境用碼錶計時',
          },
        },
        // 案例研究連結在 ticket 10 加上；skill 的 repo 維持私有，不附連結。
        {
          kind: AchievementKind.Qualitative,
          id: 'agent-workflow-skill',
          highlightRank: 4,
          title: 'AI Agent 前端開發流程',
          summary:
            '把公司從 Azure DevOps Story 到交付的前端開發流程寫成 AI Agent 的 skill：過去需求都靠人工描述給 Agent，現在改用 Azure DevOps MCP 直接讀取 Story 與 API 文件；Agent 先產出規格與實作計畫，經人核准才改程式碼。已用在日常的 Story 與 Bug 開發，並分享給團隊試用。',
          label: 'feat(agent)',
          caseStudy: { path: CaseStudyPath.AgentWorkflow, label: '案例研究：看設計導覽' },
          howItWasDone:
            '把流程拆成調查、規格、核准、實作、審查、交付六道關卡，每道都有明確的完成條件；規格經人確認才動程式，交付前再由兩個審查 Agent 分別對照程式規範與需求。規則在實際使用中持續補強，六道關卡與實際案例整理在案例研究。',
        },
        {
          kind: AchievementKind.Qualitative,
          id: 'form-communication-layer',
          highlightRank: 5,
          title: '架構整合與程式碼品質',
          summary: '把表單欄位間分散的多條溝通資料流，整合成統一的溝通邏輯層，降低重複與維護成本。',
          label: 'refactor(form)',
          howItWasDone:
            'BPM 表單以 dialog 開啟，裡面有表單資訊與要填寫的欄位。在 dialog 的進入點用裝飾器注入統一的溝通邏輯層，由它管理表單狀態，並封裝 Subject 的發送與接收事件。欄位之間不再各自訂閱分散的資料流，資料流向變得明確，跨多層元件的溝通也更直觀。',
        },
        {
          kind: AchievementKind.Qualitative,
          id: 'knowledge-sharing',
          highlightRank: 6,
          title: '知識分享與團隊影響力',
          summary:
            '為新人與初階工程師做 Code Review 與開發協助；負責新人教育訓練；把本機環境與機制寫成團隊文件。',
          label: 'docs(team)',
          talks: [
            { title: 'AI 開發 skill 分享', venue: '團隊分享', date: '2026 Q4' },
            {
              title: '前端日常：設計共用元件的那些事',
              venue: '公司月會',
              date: '2025-05',
              note: '聽眾多為非技術同仁',
            },
            {
              title: '前端也能搞 AI？Chrome Built-in AI',
              venue: '內部技術分享',
              date: '2025-10',
            },
          ],
        },
        {
          kind: AchievementKind.Qualitative,
          id: 'backend',
          highlightRank: 7,
          title: '往後端延伸',
          summary: '開始處理後端議題，以 C# 修正商業邏輯為主，並建好本機後端整合環境。',
          label: 'feat(backend)',
        },
      ],
    },
  ],
  // 「履歷網站」等 repo 公開後才填 sourceUrl，填了作品卡才出現「看原始碼」連結（ticket 12）。
  // 標題不寫「這個網站」：列印版的讀者拿著紙、不在網站上，會讀不懂（2026-12-01 ticket 13 本人決定）。
  projects: [
    {
      title: '履歷網站',
      description:
        '用 Angular 與 Signals 建置的履歷網站，和 AI Agent 協作完成。我替 Agent 搭了一套 harness：專案規則與程式規範、skills、lint 與測試關卡；從規格、tickets、TDD 到 code review 的過程都留在 repo 裡。',
    },
  ],
  // 不列 NgRx、Tailwind（還沒實際用過）；後端只輕描淡寫，不作為主要定位。
  skills: {
    [SkillTier.Core]: [
      'Angular（Standalone、Signals、變更偵測調校）',
      'TypeScript（嚴格型別）',
      '前端效能分析與優化',
    ],
    [SkillTier.Familiar]: [
      'Ionic、Capacitor',
      'PrimeNG',
      'JointJS',
      'RxJS（資料流整合）',
      '單元測試與 TDD',
    ],
    [SkillTier.DevOpsAndTools]: [
      'Azure Pipelines YAML',
      'Git',
      'Claude Code、GitHub Copilot Agent mode',
      'AI Agent 工作流設計',
    ],
    [SkillTier.Growing]: ['C# 後端（修正商業邏輯）'],
  },
  // 到期前要在 Microsoft Learn 免費線上續證。
  certifications: [
    {
      name: 'Microsoft Certified: Azure AI Engineer Associate',
      examCode: 'AI-102',
      earnedMonth: '2025-08',
      expiresMonth: '2027-08',
      verificationUrl:
        'https://learn.microsoft.com/zh-tw/users/jaysu-5215/credentials/b1a6630caabe059f',
    },
  ],
  education: [
    { school: '國立屏東科技大學', department: '資訊管理系', startYear: 2018, endYear: 2022 },
  ],
  // 敘事講轉變，不逐項重列工作經歷的成果；帶數字的里程碑連到成果，讓讀者去看證據。
  growthStory: [
    {
      years: '2021–22',
      title: '自學起步',
      story:
        '大三準備專題時，被組員做出的網頁吸引，開始透過線上資源自學 React，也做過 Node.js + Express + MongoDB 的全端練習專案。',
      milestones: [
        {
          kind: MilestoneKind.Qualitative,
          label: 'feat(web)',
          summary: '全端練習專案：JWT 登入與 RESTful API',
          date: '2021–22',
        },
      ],
    },
    {
      years: '2023–24',
      title: '站穩腳步',
      story: '在流程、文件控管等企業應用中累積 Angular 實戰經驗。',
      milestones: [
        {
          kind: MilestoneKind.Qualitative,
          label: 'feat(enterprise)',
          summary: '加入一等一科技，擔任 Angular 前端工程師',
          date: '2023-08',
        },
      ],
    },
    {
      years: '2025',
      title: '從完成任務到承擔責任',
      story:
        '開始負責相對複雜的流程與表單起單功能；也開始從被指導的角色轉為協助夥伴，負責新人教育訓練，並把關鍵機制寫成文件，降低團隊的交接成本。',
      milestones: [
        {
          kind: MilestoneKind.Qualitative,
          label: 'docs(team)',
          summary: '機制說明與本機環境指南',
          date: '2025',
        },
        {
          kind: MilestoneKind.Qualitative,
          label: 'talk(share)',
          summary: '公司月會分享共用元件的設計',
          date: '2025-05',
        },
        {
          kind: MilestoneKind.Qualitative,
          label: 'cert(azure)',
          summary: '取得 Azure AI Engineer Associate',
          date: '2025-08',
        },
      ],
    },
    {
      years: '2026',
      title: '從穩定交付到創造長期價值',
      story:
        '日常功能已能穩定交付後，我開始主動找出專案的核心痛點，不再只做被指派的需求；協助新人與初階工程師也成了固定承擔的責任，透過 Code Review 與開發協助把經驗傳下去。',
      // 2026 以月份呈現（衝刺約 3 週推算）。
      milestones: [
        {
          kind: MilestoneKind.Metric,
          label: 'perf(build)',
          summary: 'App 開發改碼後的等待：約 1 分鐘以上 → 25–30 秒',
          date: '2026-02',
          achievementId: 'app-dev-build',
        },
        {
          kind: MilestoneKind.Metric,
          label: 'perf(calendar)',
          summary: '行事曆初始載入：15 秒 → 0.5 秒',
          date: '2026-04',
          achievementId: 'calendar-performance',
        },
        {
          kind: MilestoneKind.Metric,
          label: 'ci(pipeline)',
          summary: '例行切版的人工投入：約 60 分鐘 → 0 分鐘',
          date: '2026-09～11',
          achievementId: 'release-branch-pipeline',
        },
        {
          kind: MilestoneKind.Qualitative,
          label: 'feat(agent)',
          summary: '把 AI Agent 工作流導入日常開發，並在團隊分享開發 skill',
          date: '2026-09～11',
        },
      ],
    },
  ],
  workingPrinciples: [
    {
      title: 'AI 協作有護欄',
      detail:
        '交給 AI Agent 的開發，用規格、測試與核准關卡降低隨機性、確保正確；commit、push、deploy 由人決定。',
    },
    {
      title: '重複的事交給自動化',
      detail:
        '例行切版與 hotfix、App 打包都改成按一下就跑完；不把時間耗在重複的手動步驟上，專心處理需要判斷的工作，產出效率也跟著提升。',
    },
    {
      title: '對程式碼龜毛',
      detail:
        '在意可讀性、職責清楚與低耦合：一個方法只做一件事，不為了抽象而抽象，改共用程式維持向下相容；Code Review 時具體指出，也把這套標準寫進 Agent 的關卡，讓 AI 的產出一樣守規矩。',
    },
    {
      title: '持續吸收新知',
      detail:
        '用 AI 排程定期整理前端與 LLM 的最新消息、熱門 Agent skills 榜單，挑值得的實際試用，再轉化成自己的做法：例如研究 Matt Pocock 的 skills 後，把 Standards／Spec 雙軸審查改寫進公司的 Agent 開發流程。',
    },
    {
      title: '把經驗變成文件',
      detail: '把機制說明、本機環境指南與規則寫成文件，讓團隊少走冤枉路。',
    },
  ],
  // 來源：notes/content/case-studies/calendar-performance.md。示意程式碼是自己重寫的通用範例，不是公司的程式碼。
  calendarCaseStudy: {
    title: '行事曆效能優化',
    lede: '找出「誰在逼瀏覽器重算版面」，再把問題分成可控與不可控，分別處理。',
    methodology: ['先量測', '找真正的瓶頸', '分可控與不可控', '權衡修法的風險'],
    stages: [
      {
        heading: '第一階段：初始渲染',
        condition: '約 2,100 筆行程（約 70 筆 × 31 天）',
        result: {
          label: '初始渲染',
          before: '約 15 秒',
          after: { value: '0.5', unit: '秒' },
          change: '縮短約 96%',
        },
        rootCause: {
          paragraphs: [
            '共用的文字截斷元件，把「要不要顯示 tooltip」寫成 template 上的方法，每次執行都讀取元素尺寸。初始載入時每筆行程都要算一次，之後每一輪變更偵測再全部重算，2,100 筆加起來就卡住了。這個元件以前只用在一頁 15～45 筆的列表，所以問題一直沒浮現。',
          ],
          diagram: {
            title: '強制 reflow 是怎麼發生的',
            steps: [
              { title: '讀取 DOM 尺寸', detail: '寬高、捲動寬度這類數值' },
              { title: '瀏覽器被迫重算版面', detail: '先同步完成 layout 才能回傳' },
              { title: '上千個元件重複這件事', detail: '每筆行程各一次' },
            ],
            loopLabel: '每一輪變更偵測',
            description:
              'FullCalendar 同時在調整元素尺寸，讀寫交錯，瀏覽器只能一次次同步重算版面（強制 reflow）。',
          },
        },
        fixes: [
          {
            title: '截斷判斷移出變更偵測路徑',
            scope: FixScope.Controllable,
            saving: '省下約 12 秒',
            text: '不再隨變更偵測讀取 DOM。之後我也定下原則：template 不綁會被頻繁呼叫的方法。',
            codeSamples: [
              {
                caption: 'Before：判斷寫成 template 上的方法',
                code: `<!-- 每次變更偵測、每筆行程都呼叫一次 -->
<span #text [title]="isTruncated(text) ? content() : ''">
  {{ content() }}
</span>

isTruncated(element: HTMLElement): boolean {
  // 讀取尺寸：逼瀏覽器先重算版面
  return element.scrollWidth > element.clientWidth;
}`,
              },
              {
                caption: 'After：移出變更偵測路徑，例如滑鼠移入時才判斷',
                code: `<!-- template 只讀已算好的值 -->
<span #text [title]="tooltip()" (mouseenter)="checkTruncation(text)">
  {{ content() }}
</span>

checkTruncation(element: HTMLElement): void {
  // 只在使用者要看 tooltip 時讀一次尺寸
  const truncated = element.scrollWidth > element.clientWidth;
  this.tooltip.set(truncated ? this.content() : '');
}`,
              },
            ],
          },
          {
            title: '改用官方的 eventContent callback',
            scope: FixScope.ThirdParty,
            saving: '再省下約 2.5 秒',
            text: '套件內部的 reflow 擋不掉，就降低每次的成本：自己建立行程內容元件，減少套件處理 DOM 的工作。',
            codeSamples: [
              {
                caption: 'Before：行程內容寫在 .html 的 template 裡，交給套件渲染',
                code: `<full-calendar [options]="options">
  <ng-template #eventContent let-arg>
    <div class="event">{{ arg.event.title }}</div>
  </ng-template>
</full-calendar>`,
              },
              {
                caption: 'After：自己建立內容元件，直接交出 DOM 節點',
                code: `eventContent: (arg) => {
  const chip = this.viewContainer.createComponent(EventChip);
  chip.setInput('event', arg.event);
  return { domNodes: [chip.location.nativeElement] };
},`,
              },
            ],
          },
        ],
      },
      {
        heading: '第二階段：點選日期的卡頓',
        condition: '約 3,100 筆行程，點選日期格子',
        result: {
          label: '點選日期的回應',
          before: '約 1.75 秒',
          after: { value: '240', unit: '毫秒' },
          change: '縮短約 86%',
        },
        fixes: [
          {
            title: 'OnPush 搭配 Signals',
            scope: FixScope.Controllable,
            text: '變更偵測太多 → 有主動通知（例如 signal 改變）時才檢查元件。',
          },
          {
            title: '不重複設定行事曆選項',
            scope: FixScope.Controllable,
            text: '重設選項會讓套件重新渲染 → 只在需要時才設定。',
          },
          {
            title: '閒置元件池',
            scope: FixScope.Controllable,
            text: 'eventContent 被頻繁呼叫、每次都新建元件 → 先重用閒置的元件；首次渲染再省下 400 多毫秒。',
            codeSamples: [
              {
                caption: 'Before：每次進入 callback 都新建元件',
                code: `eventContent: (arg) => {
  const chip = this.viewContainer.createComponent(EventChip);
  chip.setInput('event', arg.event);
  return { domNodes: [chip.location.nativeElement] };
},`,
              },
              {
                caption: 'After：先拿閒置的元件，沒有才新建',
                code: `// 行程離開畫面時，元件放回 idleChips 等下次使用
eventContent: (arg) => {
  const chip = this.idleChips.pop()
    ?? this.viewContainer.createComponent(EventChip);
  chip.setInput('event', arg.event);
  return { domNodes: [chip.location.nativeElement] };
},`,
              },
            ],
          },
        ],
      },
    ],
    judgement: {
      label: '判斷',
      heading: '為什麼不直接升級套件',
      paragraphs: [
        '頻繁觸發 reflow、頻繁呼叫 eventContent，官方回覆已在 v7 修正。但當時 v7 還不穩定，所以先用自己能控制的優化撐住效能，等新版穩定再升級：在「立即修好」和「穩定性風險」之間取捨。',
      ],
    },
    // Demo 的程式碼完全自己重寫，假資料、不用公司的程式碼、畫面或錄影。
    demo: {
      instructions:
        '用乾淨的環境還原當時的效果：切換優化前／優化後會重新量測，點任一天量點選的回應。',
      resultCaption: '量測結果（毫秒）',
      // 桌機約 2,100 筆（68 筆 × 31 天），和案例研究第一階段的測試條件一致。
      eventsPerDay: { [DemoViewport.Desktop]: 68, [DemoViewport.Mobile]: 32 },
    },
  },
  // 素材是 notes/content/projects.md 的 Agent skill 段落，並對照 skill repo 的實際內容（2026-12-01，commit 33a418d）；
  // skill repo 維持私有，頁面不附連結。示意片段摘錄自 skill 的規則，拿掉公司名稱、系統與工具細節。
  // 規則只寫一句重點，細節留給示意片段，兩邊不重複。
  agentWorkflowCaseStudy: {
    title: 'AI Agent 前端開發流程',
    lede: '把 Agent 開發 Story、功能與 Bug 的過程，變成有核准關卡、可驗證、可追溯的流程；許多規則是實際使用時碰到問題後才補上的。',
    gates: [
      {
        name: '調查',
        rule: '用明確的完成條件決定什麼時候停止調查：每條驗收條件五項證據齊備才停。',
        failurePrevented: '調查不足或過度調查。',
        snippet: {
          caption: '調查完成條件',
          code: `## 調查完成條件（每條驗收條件）
1. 修改位置：檔案 → 方法／模板區塊
2. 涉及 API 者的契約證據
3. 一處可沿用的同類既有實作
4. 已讀適用的 repo instructions
5. 面向清單已逐項處理
五項齊備即停止；實作中遇到新依賴，再針對它調查。`,
        },
      },
      {
        name: '規格',
        rule: '使用者確認的是需求加做法，不只是效果；涉及 UI 時寫出版面結構樹與設計稿細節清單，圖看不清就直說，向使用者索取。',
        failurePrevented: '實作結果和期望有出入，交付後還要回頭改。',
        snippet: {
          caption: '規格共識摘要（固定標題，沒有內容也寫「無」）',
          code: `## 規格共識摘要
1. 目標與範圍
2. 驗收條件（表）
3. UI 狀態與不變行為
   版面結構：
   篩選區塊（共用灰底）
   ├─ 標題＋說明圖示（緊鄰標題右側）
   └─ 選項群組 → 子選項
   設計稿細節：色碼、框線、間距、狀態樣式…
4. 預期做法概要
5. 未知事項與預設假設`,
        },
      },
      {
        name: '核准',
        rule: '明定每個階段能不能改程式碼，「方向正確」不算核准；小任務可以選擇計畫產出後直接實作，只省掉等待，計畫照寫。',
        failurePrevented: 'Agent 還沒取得共識就先改程式碼；小任務也得多等一輪計畫核准。',
        snippet: {
          caption: '各階段能不能改程式碼',
          code: `## 核准關卡
- 調查、規格確認、計畫核准：否（只讀）
- 實作：是，僅限核准範圍
- 驗證：只修本次造成、範圍內的問題
「方向正確」「沒問題」是討論，不是核准。

規格確認輪的選項：
- 確認規格，進入計畫（預設，等計畫核准）
- 確認規格，計畫產出後直接實作
  計畫照常完整產出；碰到規則例外、需要比較做法、
  需另外授權的操作，仍停下來問`,
        },
      },
      {
        name: '實作',
        rule: '動手前讀完規範全文，並把「必讀」段寫進 session 記錄，context 壓縮後第一件事是重讀；安裝套件、commit、push 都要另外授權。',
        failurePrevented: '長對話的 context 壓縮後，Agent 忘了規範。',
        snippet: {
          caption: 'session 記錄的「必讀」段',
          code: `## 必讀（原樣保留，也保留在任何對話摘要中）
1. 計畫列出的「適用規則」原文
2. 程式品質規範與 repo instructions 的路徑
   （壓縮、中斷或全新上下文時讀全文）
3. 對照規則前不得編輯程式碼`,
        },
      },
      {
        name: '審查',
        rule: '自查 13 項後，同時啟動 Standards／Spec 兩個唯讀審查 subagent；審查發現要由主 agent 對照程式碼核實才採納。',
        failurePrevented: '自己改、自己驗，盲點抓不到。',
        snippet: {
          caption: '交付前審查的順序',
          code: `## 交付前審查
1. 自查：13 項＋適用規則，任一項為「是」就修正重查
2. 產生 diff 檔
3. 同時啟動兩個唯讀 subagent（低價模型）
   - Standards：對照程式品質規範與 repo instructions
   - Spec：對照驗收條件、計畫、版面結構樹與設計稿細節
4. 主 agent 對照程式碼核實後才採納；兩軸分開呈現`,
        },
      },
      {
        name: '交付',
        rule: '畫面驗證要不要做、用 mock 還是實際環境，在規格確認時就問；只用內建瀏覽器、不猜頁面；交付報告只寫實際驗證過的項目。',
        failurePrevented:
          'Agent 自己決定要不要開瀏覽器驗證；不確定該到哪個頁面、哪個設定時自己猜，例如把設定檔裡的某個開關誤認為環境設定。',
        snippet: {
          caption: '畫面驗證題：先查操作路徑會不會寫入資料',
          code: `## 畫面驗證（規格確認輪一起問）
不會寫入，或有 mock：
- 不執行／執行（mock）／執行（實際環境）
只能用實際環境且會寫入：先列出寫入內容，再選
- 不執行（標未驗證）
- 我操作到寫入後的狀態，你接手觀察（建議）
- 照跑（授權上述寫入，確認目標是測試環境）`,
        },
      },
    ],
    fieldRecord: {
      intro:
        '在日常的 Story 與 Bug 開發中使用，並整理幾個實際用法與案例分享到團隊 wiki，讓同事了解這個 skill、動手試用。',
      cases: [
        {
          context: '功能 Story',
          outcome:
            '規格問答時發現後端設計文件少列了一組 API，在實作前就請後端補上，不會做到一半才卡住。',
        },
        {
          context: '畫布新功能 POC',
          outcome: '原估 15 小時，約 5 小時完成功能與細節調整。',
        },
        {
          context: 'UI bug',
          outcome: '用 mock 資料開瀏覽器重現問題再修復，交付時附上驗證結果。',
        },
        {
          context: '交付後追加需求',
          outcome: '同一段對話裡追加需求，Agent 仍重新分析、問答確認、驗證畫面，不會直接改程式碼。',
        },
      ],
    },
    ruleOriginsIntro: '規則不是一開始就寫好的：Agent 每犯一種錯，就補一條規則擋住它。',
    // Agent 犯的錯 → 補上的規則；每列都對照過 skill repo。瑣碎的環境問題（port、瀏覽器工具）不列。
    ruleOrigins: [
      {
        failure: 'Agent 自己決定要不要開瀏覽器驗證',
        rule: '要不要做畫面驗證、用 mock 還是實際環境，改由使用者在規格確認時選',
      },
      {
        failure: 'Agent 不確定該到哪個頁面、哪個設定時，會自己猜',
        rule: '不猜測：沒把握就請使用者確認，或請使用者先開到指定頁面',
      },
      {
        failure: '實作結果和期望有出入，交付後還要回頭改',
        rule: '規格寫出版面結構樹與設計稿細節清單；圖看不清就直說，向使用者索取',
      },
      {
        failure: '只需要一小段規範，卻得讀整份 reference',
        rule: 'reference 拆細、符合條件才載入，減少常駐的 token',
      },
      {
        failure: '小任務也得多等一輪計畫核准',
        rule: '規格確認時可以選「計畫產出後直接實作」：計畫照寫，只省掉等待',
      },
      {
        failure: '自己改、自己驗，盲點抓不到',
        rule: '研究 Matt Pocock 的 Skills 後挑出雙軸審查改寫：Standards／Spec 兩個唯讀 subagent 同時審查，發現由主 agent 核實才採納',
      },
    ],
    siteNote:
      '這個網站也是和 AI Agent 協作開發的：同樣先寫規格、拆 tickets，再用 TDD、lint 與 code review 把關。',
  },
};
