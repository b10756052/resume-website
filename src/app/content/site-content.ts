import {
  AchievementKind,
  CaseStudyPath,
  DemoViewport,
  FixScope,
  FlowArrangement,
  FlowRowKind,
  FlowStepKind,
  MilestoneKind,
  SiteContent,
  SkillTier,
} from './content.model';

// 網站上的所有文案。內容都經過去識別化：不寫公司內部的系統、套件與專案名稱。
export const siteContent: SiteContent = {
  profile: {
    name: '蘇志傑',
    englishName: 'Jay Su',
    title: 'Angular 前端工程師',
    positioning: (careerYears) =>
      `${careerYears} 年企業應用的 Angular 開發經驗，專注效能與可維護性，也把團隊的重複工作變成自動化流程。`,
    description:
      'Angular 前端工程師的履歷。每項成果都有優化前後的數字和量測方式，另外附三篇案例研究和可以操作的 Demo。',
    email: 'b10756052@gmail.com',
    githubUsername: 'b10756052',
    portrait: { src: 'portrait.jpg', alt: '大頭照' },
    // 列印版抬頭與連結預覽的絕對網址都用它；GitHub Pages 的預設網址，和 angular.json 的 baseHref 對應。
    siteUrl: 'https://b10756052.github.io/resume-website/',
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
          headline: { text: '兩千多筆行程的行事曆，打開從 15 秒變成', emphasis: '0.5 秒' },
          summary:
            '找出共用元件在每次變更偵測都逼瀏覽器重算版面的瓶頸並優化。接著用 OnPush 搭配 Signals，讓點月曆日期格子後的反應時間從 1.75 秒縮到 240 毫秒。',
          label: 'perf(calendar)',
          howItWasDone:
            '把共用文字截斷元件讀取尺寸的判斷，移出變更偵測路徑。FullCalendar 內部的版面重算擋不掉，就改用官方的 eventContent callback，降低每次的成本。之後再重構頁面與小月曆的 effect，釐清觸發時機與職責。',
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
            condition: '初始載入約兩千多筆行程，點日期時約三千多筆。',
            method:
              '用 production build 和 DevTools Performance 量，Chrome、Edge、Firefox 都能重現。',
          },
        },
        {
          kind: AchievementKind.Metric,
          id: 'release-branch-pipeline',
          highlightRank: 2,
          title: '共用套件發版與 hotfix 自動化',
          headline: { text: '每個衝刺約 60 分鐘的手動發版，變成', emphasis: '按一下' },
          summary:
            '用 Azure Pipelines 做了兩條發版流程，管理 5 個共用套件。\n例行發版：每個衝刺一次，要發哪些套件、升哪個版號，都由 pipeline 依規則判斷。\nhotfix：升版、發佈、更新到使用套件的專案、寫版本紀錄，按一下就完成。',
          label: 'ci(pipeline)',
          caseStudy: { path: CaseStudyPath.ReleasePipeline, label: '案例研究：看兩條流程' },
          howItWasDone:
            '例行發版：沒有相依的套件同時建置。5 個套件各要約 10 分鐘，依序跑要將近 50 分鐘，現在 pipeline 在背景約 30 分鐘跑完，不需要人盯著。\nhotfix：各分支先同時檢查能不能建置，全部通過才依序發佈。如果分支的版號比已發佈的還舊就擋下，避免發出少了前一個修正的版本。',
          metrics: [
            {
              label: '發版人工時間',
              before: '約 60 分鐘',
              after: { value: '0', unit: '分鐘' },
              change: '省下約 1 小時',
              afterText: '一鍵觸發',
            },
          ],
          evidence: {
            condition: '人工時間只算需要有人操作或盯著的時間，按下去之後就能去做別的事。',
            method: '例行發版每個衝刺一次，hotfix 以一次發佈一個套件計。',
          },
        },
        {
          kind: AchievementKind.Metric,
          id: 'app-dev-build',
          highlightRank: 3,
          title: 'App 開發的打包流程自動化',
          headline: { text: '改碼後建置從 1 分鐘以上，縮到', emphasis: '25–30 秒' },
          summary:
            '重寫打包邏輯，改用 watch 增量建置加自動壓縮，不用每次整包重建。修一個 bug 常要來回改好幾輪，省下的時間跟著輪數累加。列入團隊 OKR 成果。',
          label: 'perf(build)',
          howItWasDone:
            '原本的腳本每次都刪掉建置結果、從頭完整建置再壓縮。改成兩個終端分工：一個用 Angular 的 watch 模式增量建置，只重建有變的部分，另一個監看建置結果，有更新就自動壓縮並印出提示。',
          metrics: [
            {
              label: '改碼後建置',
              before: '1 分鐘以上',
              after: { value: '25–30', unit: '秒' },
              change: '約減半',
            },
          ],
          evidence: {
            condition: '從改完程式碼到能在模擬器或手機上載入，',
            method: '在本機用碼錶計時。',
          },
        },
        // skill 的 repo 維持私有，不附連結。
        {
          kind: AchievementKind.Qualitative,
          id: 'agent-workflow-skill',
          highlightRank: 4,
          title: 'AI Agent 前端開發流程',
          headline: { text: '把 Story 到交付拆成六道關卡，讓 Agent 一關一關走' },
          summary:
            '把公司從 Azure DevOps Story 到交付的前端開發流程，寫成 AI Agent 的 skill。過去需求靠人工描述給 Agent，現在用 Azure DevOps MCP 直接讀取 Story 與 API 文件。Agent 先產出規格與實作計畫，經人核准才改程式碼，不會因為誤解需求就直接改錯地方。程式規範也寫成審查關卡，每次交付都用同一套標準檢查。已用在日常的 Story 與 Bug 開發，並分享給團隊試用。',
          label: 'feat(agent)',
          caseStudy: { path: CaseStudyPath.AgentWorkflow, label: '案例研究：看設計導覽' },
          howItWasDone:
            '把流程拆成調查、規格、核准、實作、審查、交付六道關卡，每道都有明確的完成條件。規格經人確認才動程式，交付前再由兩個審查 Agent 分別對照程式規範與需求。規則在實際使用中持續補強，六道關卡與實際案例整理在案例研究。',
        },
        {
          kind: AchievementKind.Qualitative,
          id: 'form-communication-layer',
          highlightRank: 5,
          title: 'BPM 表單欄位溝通整合',
          headline: { text: '日後新增的表單元件，不用再跨好幾層傳屬性和事件' },
          summary:
            '表單欄位之間傳資料，原本分散在兩種 Subject、要繞過好幾層，新增一個欄位常常要跟著改中間經過的元件。我把它整合成一個共用的溝通層，欄位、layout 和之後新增的元件都只要接這一層，中間的元件不用再幫忙轉傳。',
          label: 'refactor(form)',
          howItWasDone:
            '在表單 dialog 的進入點用裝飾器注入這一層，封裝 Subject 的發送與接收，原本要跨好幾層傳遞的屬性和事件，也能直接放進這一層管理。',
        },
        {
          kind: AchievementKind.Qualitative,
          id: 'knowledge-sharing',
          highlightRank: 6,
          title: '知識分享與團隊影響力',
          summary:
            '負責新人教育訓練，為初階工程師做 Code Review 與開發協助。參加 WebConf Taiwan 2026 後，把 12 場議程整理成結構化筆記分享給團隊，也把本機開發環境的設定寫成團隊文件。',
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
          summary:
            '開始參與 C# 後端議題，修改既有商業邏輯並排查問題，也從後端的角度整理出更方便的本機串接方式，寫成文件分享給前端夥伴。',
          label: 'feat(backend)',
        },
      ],
    },
  ],
  // 填了 sourceUrl，作品卡才出現「看原始碼」連結。
  // 標題不寫「這個網站」：列印版的讀者拿著紙、不在網站上，會讀不懂。
  projects: [
    {
      title: '履歷網站',
      description:
        '用 Angular 與 Signals 開發、和 AI Agent 協作完成的履歷網站。實踐 harness engineering：定義開發規則與程式規範、用 skills 驅動從規格到 code review 的開發流程、寫腳本讓 Agent 自己驗證畫面，再把每次碰到的問題回寫成規則。',
      sourceUrl: 'https://github.com/b10756052/resume-website',
    },
    {
      // repo 仍為私有，公開後再補 sourceUrl。
      title: '要吃什麼啦',
      description:
        '2–20 人一起投票決定吃什麼的即時 Web App：用 Angular 與 Signals 做滑卡投票、NestJS + Socket.IO 即時同步成員與票數，用 Google Places 找附近營業中的餐廳，依淨分選出結果並一鍵開 Google Maps。',
      demoUrl: 'https://what-to-eat-stwl.onrender.com',
    },
  ],
  // 只列實際用過的技術。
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
        '開始負責相對複雜的流程與表單起單功能。也開始從被指導的角色轉為協助夥伴，負責新人教育訓練，並把關鍵機制寫成文件，降低團隊的交接成本。',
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
        '日常功能已能穩定交付後，我開始主動找出專案的核心痛點，不再只做被指派的需求。協助新人與初階工程師也成了固定承擔的責任，透過 Code Review 與開發協助把經驗傳下去。',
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
          summary: '例行發版的人工投入：約 60 分鐘 → 按一下',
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
        '交給 AI Agent 的開發，用規格、測試與核准關卡降低隨機性、確保正確。commit、push、deploy 由人決定。',
    },
    {
      title: '重複的事交給自動化',
      detail:
        '例行發版與 hotfix、App 打包都改成按一下就跑完。不把時間耗在重複的手動步驟上，專心處理需要判斷的工作，產出效率也跟著提升。',
    },
    {
      title: '對程式碼龜毛',
      detail:
        '在意可讀性、職責清楚與低耦合：一個方法只做一件事，不為了抽象而抽象，改共用程式維持向下相容。Code Review 時具體指出，也把這套標準寫進 Agent 的關卡，讓 AI 的產出一樣守規矩。',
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
  // 示意程式碼是自己重寫的通用範例，不是公司的程式碼。
  calendarCaseStudy: {
    title: '行事曆效能優化',
    description:
      '行事曆初始載入從 15 秒降到 0.5 秒：先量測、找出逼瀏覽器重算版面的元件，再把問題分成可控與不可控分別處理。附可操作的前後對照 Demo。',
    lede: '找出「誰在逼瀏覽器重算版面」，再把問題分成可控與不可控，分別處理。',
    methodology: ['先量測', '找真正的瓶頸', '分可控與不可控', '權衡修法的風險'],
    stages: [
      {
        heading: '第一階段：初始渲染',
        condition: '約兩千多筆行程',
        result: {
          label: '初始渲染',
          before: '約 15 秒',
          after: { value: '0.5', unit: '秒' },
          change: '縮短約 96%',
        },
        rootCause: {
          paragraphs: [
            '共用的文字截斷元件，把「要不要顯示 tooltip」寫成 template 上的方法，每次執行都讀取元素尺寸。初始載入時每筆行程都要算一次，之後每一輪變更偵測再全部重算，兩千多筆加起來就卡住了。這個元件以前只用在一頁 15～45 筆的列表，所以問題一直沒浮現。',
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
  // 節點直接交給套件，要先把內容畫好
  chip.changeDetectorRef.detectChanges();
  return { domNodes: [chip.location.nativeElement] };
},`,
              },
            ],
          },
          {
            title: '閒置元件池',
            scope: FixScope.Controllable,
            text: '建立行程元件很花時間，所以先重用閒置的元件，不用每次透過 ViewContainerRef 新建。再次載入時再省下 400 多毫秒。',
            codeSamples: [
              {
                caption: 'Before：每次進入 callback 都新建元件',
                code: `eventContent: (arg) => {
  const chip = this.viewContainer.createComponent(EventChip);
  chip.setInput('event', arg.event);
  // 節點直接交給套件，要先把內容畫好
  chip.changeDetectorRef.detectChanges();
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
  // 重用的元件也要先把新內容畫好，才交給套件
  chip.changeDetectorRef.detectChanges();
  return { domNodes: [chip.location.nativeElement] };
},`,
              },
            ],
          },
        ],
      },
      {
        heading: '第二階段：點選日期的卡頓',
        condition: '約三千多筆行程，點選日期格子',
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
            text: '變更偵測跑太多次，所以改成有主動通知（例如 signal 改變）時才檢查元件。',
          },
          {
            title: '不重複設定行事曆選項',
            scope: FixScope.Controllable,
            text: '重設選項會讓套件重新渲染，所以只在需要時才設定。',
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
        '這是排除產品環境影響的最小重現：只跑月曆本身，單獨比較優化前後的差距。切換優化前後會重新量測，點任一天量點選的回應。',
      resultCaption: '量測結果（毫秒）',
      // 桌機約 2,100 筆（68 筆 × 31 天），和案例研究第一階段的測試條件一致。
      // 手機也用 2,100 筆：只有 1,000 筆時，手機上優化前不到 1 秒，看不出差距。
      eventsPerDay: { [DemoViewport.Desktop]: 68, [DemoViewport.Mobile]: 68 },
    },
  },
  // 示意片段摘錄自實際使用的 Agent skill 規則，拿掉公司名稱、系統與工具細節；skill 本身不公開，頁面不附連結。
  // 規則只寫一句重點，細節留給示意片段，兩邊不重複。
  agentWorkflowCaseStudy: {
    title: 'AI Agent 前端開發流程',
    description:
      '把 AI Agent 開發 Story、功能與 Bug 的過程，變成有核准關卡、可驗證、可追溯的六道關卡流程，規則在實際使用中持續補強。',
    lede: '把 Agent 開發 Story、功能與 Bug 的過程，變成有核准關卡、可驗證、可追溯的流程。很多規則是實際使用時碰到問題才補上的。',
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
        rule: '使用者確認的是需求加做法，不只是效果。涉及 UI 時寫出版面結構樹與設計稿細節清單，圖看不清楚就直接向使用者要。',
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
        rule: '明定每個階段能不能改程式碼，「方向正確」不算核准。小任務可以選擇計畫產出後直接實作，只是省掉等待，計畫還是照寫。',
        failurePrevented: 'Agent 還沒取得共識就先改程式碼。小任務也得多等一輪計畫核准。',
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
        rule: '動手前讀完規範全文，並把「必讀」段寫進 session 記錄，context 壓縮後第一件事是重讀。安裝套件、commit、push 都要另外授權。',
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
        rule: '自查 13 項後，同時啟動 Standards／Spec 兩個唯讀審查 subagent。審查找到的問題，要由主 agent 對照程式碼確認後才採納。',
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
        rule: '畫面驗證要不要做、用 mock 還是實際環境，在規格確認時就先問。只用內建瀏覽器，不猜頁面。交付報告只寫實際驗證過的項目。',
        failurePrevented:
          'Agent 自己決定要不要開瀏覽器驗證。不確定該到哪個頁面、哪個設定時就自己猜，例如把設定檔裡的某個開關誤認為環境設定。',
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
    // Agent 犯的錯 → 補上的規則；瑣碎的環境問題（port、瀏覽器工具）不列。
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
        rule: '規格寫出版面結構樹與設計稿細節清單，圖看不清楚就直接向使用者要',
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
  // 套件依發佈規則命名、不寫內部名稱，示意 YAML 自己重寫成通用範例。
  releasePipelineCaseStudy: {
    title: '共用套件發版與 hotfix 自動化',
    description:
      '共用套件的例行發版與 hotfix 改成按一下就在背景跑完，每次省下約 60 分鐘人工。發佈範圍寫成規則，依相依關係排 stage。',
    ledes: [
      '例行發版：原本每個衝刺要全程手動處理約 60 分鐘，現在按一下就在背景跑完。',
      'hotfix：修正放進分支後按一下，每次也能省下約 60 分鐘。',
    ],
    scale: [
      { value: '5', label: '個共用套件' },
      { value: '3', label: '個使用端專案' },
    ],
    result: {
      label: '發版人工時間',
      before: '約 60 分鐘',
      after: { value: '0', unit: '分鐘' },
      change: '省下約 1 小時',
      afterText: '一鍵觸發',
    },
    pipelines: [
      {
        tabLabel: '例行發版',
        heading: 'dev → testing',
        condition: '每個衝刺一次・最多 5 個套件',
        flowText:
          '手動是一個人照順序升版、發佈、裝進 3 個使用端專案、更新版本紀錄，約 60 分鐘、全程要盯著。改成 pipeline 後同時跑，約 30 分鐘跑完，全程不需要人在旁邊。',
        flow: {
          label: '例行發版的流程',
          rows: [
            {
              kind: FlowRowKind.Group,
              label: '同時跑',
              arrangement: FlowArrangement.Parallel,
              lanes: [
                {
                  name: '有改動才發佈的套件 ×3',
                  steps: [
                    { label: '這次有改動嗎？', kind: FlowStepKind.Automated },
                    { label: '建置通過才發佈', kind: FlowStepKind.Release },
                  ],
                },
                {
                  name: '每次都發佈的套件 ×2',
                  steps: [
                    { label: '升次版號', kind: FlowStepKind.Automated },
                    { label: '建置通過才發佈', kind: FlowStepKind.Release },
                  ],
                },
              ],
            },
            {
              kind: FlowRowKind.Step,
              step: { label: '等發佈 CI 跑完', kind: FlowStepKind.Automated },
            },
            // 寫版本紀錄和另外兩步同時跑。
            {
              kind: FlowRowKind.Group,
              label: '同時跑',
              arrangement: FlowArrangement.Parallel,
              lanes: [
                { steps: [{ label: '升開發版號', kind: FlowStepKind.Automated }] },
                { steps: [{ label: '裝進使用端 ×3', kind: FlowStepKind.Automated }] },
                { steps: [{ label: '寫版本紀錄', kind: FlowStepKind.Automated }] },
              ],
            },
          ],
        },
        practices: [
          {
            title: '發佈正式版前先建置驗證',
            text: '正式版發出去就收不回、版號也用掉了，所以先對齊遠端最新的 commit 建置，過了才推 tag。哪個套件沒過，就只有它不發。',
          },
          {
            title: '發佈範圍寫成規則',
            text: '有改動才發佈的套件，先查套件庫：有開發中的 build 版、還沒發過正式版才發。後面每一步只處理這次真的有發佈的套件。',
          },
          {
            title: '依相依關係排 stage',
            text: '沒有相依的同時跑，5 個套件各約 10 分鐘的建置不用依序等近 50 分鐘。有先後順序的用 stage 依賴排，版號、build ID 用輸出變數往後傳。',
            codeSamples: [
              {
                caption: '沒有相依的 stage 同時跑，匯流處列出全部前置 stage',
                code: `stages:
  - stage: ReleaseChangedPackages   # 有改動才發佈的套件
    dependsOn: []                   # 不等任何 stage，一開始就跑
  - stage: BumpPackageD             # 每次都發佈的套件
    dependsOn: []
  - stage: ReleasePackageD
    dependsOn: BumpPackageD
  - stage: WaitForRelease
    # 要讀 BumpPackageD 的輸出，就得直接相依它
    dependsOn: [ReleaseChangedPackages, ReleasePackageD, BumpPackageD]
    variables:
      # 前面 stage 輸出的版號要到執行時才知道，用 runtime expression 讀
      Version: $[ stageDependencies.BumpPackageD.Bump.outputs['SetVersion.Version'] ]`,
              },
            ],
          },
          {
            title: '準確等到自己觸發的發佈 CI',
            text: '推 tag 後反查它觸發的 build，交給環境檢查等待，這約 10 分鐘不佔用 agent，放行後再逐一確認每個都成功。hotfix 也共用這段。',
            codeSamples: [
              {
                caption: '等待的 job 掛在環境上，環境的檢查等發佈 build 結束才放行',
                code: `- stage: WaitForRelease
  jobs:
    - deployment: VerifyRelease
      # 環境上設定「呼叫 REST API」的檢查：在伺服器端輪詢發佈 build，
      # 放行前不配發 agent
      environment: wait-for-package-release
      variables:
        BuildIds: $[ stageDependencies.CollectBuildIds.Collect.outputs['SetIds.BuildIds'] ]
      strategy:
        runOnce:
          deploy:
            steps:
              # 放行後再確認每個發佈 build 都成功
              - pwsh: ./scripts/assert-builds-succeeded.ps1 -BuildIds "$(BuildIds)"`,
              },
            ],
          },
        ],
      },
      {
        tabLabel: 'hotfix',
        heading: 'master、release、testing',
        condition: '一次一個套件・從受影響的分支起跑',
        flowText:
          '從 master 起跑要處理三個分支：手動要逐一對版號、推 tag 最多三次、裝進最多 9 個專案分支、寫三筆版本紀錄。現在選好套件和起點按一下，不管從哪個分支起跑都一樣。',
        flow: {
          label: 'hotfix 的流程',
          rows: [
            {
              kind: FlowRowKind.Step,
              step: { label: '開發者把修正放進各分支，按一下', kind: FlowStepKind.Manual },
            },
            {
              kind: FlowRowKind.Group,
              label: '預檢・同時跑',
              arrangement: FlowArrangement.Parallel,
              lanes: [
                { steps: [{ label: 'master', kind: FlowStepKind.Automated, note: '只建置' }] },
                { steps: [{ label: 'release', kind: FlowStepKind.Automated, note: '只建置' }] },
                { steps: [{ label: 'testing', kind: FlowStepKind.Automated, note: '只建置' }] },
              ],
            },
            {
              kind: FlowRowKind.Group,
              label: '發佈・依序',
              arrangement: FlowArrangement.Sequential,
              entryNote: '全部通過才往下',
              lanes: [
                { steps: [{ label: 'master', kind: FlowStepKind.Release }] },
                { steps: [{ label: 'release', kind: FlowStepKind.Release }] },
                { steps: [{ label: 'testing', kind: FlowStepKind.Release }] },
              ],
            },
            {
              kind: FlowRowKind.Step,
              step: { label: '等發佈 CI 跑完', kind: FlowStepKind.Automated },
            },
            {
              kind: FlowRowKind.Group,
              label: '同時跑',
              arrangement: FlowArrangement.Parallel,
              lanes: [
                { steps: [{ label: '裝進使用端', kind: FlowStepKind.Automated }] },
                { steps: [{ label: '寫版本紀錄', kind: FlowStepKind.Automated }] },
              ],
            },
          ],
        },
        practices: [
          {
            title: '全部預檢通過才發佈',
            text: '要發的分支同時建置，先不推送任何東西。只要一個沒過，就全都不發。',
          },
          {
            title: '自動決定 patch 版號',
            text: '分支版號和同一條版本線（例如 2.17.x）最新的 tag 比：一樣就升 patch，比 tag 新就沿用，落後就擋下，避免發出少了前一個修正的版本。',
          },
          {
            title: '依序發佈，同一條版本線只發一次',
            text: '後面的分支要讀前面發佈的版號，所以依序跑，前面失敗後面就不跑。停在同一條版本線的分支只同步版號。',
          },
          {
            title: '只裝進同一條版本線的使用端',
            text: '版本線對不上就不裝並警告，避免把使用端意外升到另一個次版號。已經是新版就略過，失敗可以直接重試。',
          },
          {
            title: '一條 pipeline 涵蓋 5 個套件、3 種起點',
            text: 'template 依起點展開預檢與發佈的 job，不用為每種組合各寫一條。',
            codeSamples: [
              {
                caption: '依起點用 compile-time expression 決定要展開哪些分支的 job',
                code: `parameters:
  - name: StartFrom
    values: [master, release, testing]

stages:
  - stage: Precheck
    jobs:
      - template: templates/precheck.yml
        parameters:
          Targets:
            - \${{ if eq(parameters.StartFrom, 'master') }}:
                - master
            - \${{ if in(parameters.StartFrom, 'master', 'release') }}:
                - release
            - testing

# templates/precheck.yml：每個分支展開成一個 job，同時跑
jobs:
  - \${{ each target in parameters.Targets }}:
      - job: Precheck_\${{ target }}`,
              },
            ],
          },
        ],
      },
    ],
    judgement: {
      label: '判斷',
      heading: '為什麼把驗證放在發佈正式版之前',
      intro: '正式版發出去就收不回、版號也用掉了，所以兩條 pipeline 的設計都圍繞這一點：',
      points: [
        {
          title: '發佈前擋下',
          text: 'hotfix 全有或全無，所有分支預檢通過才推送。例行發版以套件為單位，哪個建置沒過就只有它不發。',
        },
        {
          title: '從失敗的地方接著跑',
          text: '只重跑失敗的 stage，前面做完的不重做。安裝前會先比對使用端版本，已經裝好的就直接略過。',
        },
        {
          title: '卡住可以人工接手',
          text: '文件把每個 stage 對應到手動步驟，從中斷處接著做。',
        },
      ],
    },
  },
};
