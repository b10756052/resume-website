import {
  AchievementKind,
  AgentWorkflowCaseStudy,
  CalendarCaseStudy,
  CaseStudyPath,
  DemoViewport,
  Experience,
  FixScope,
  FlowArrangement,
  FlowRowKind,
  FlowStepKind,
  MilestoneKind,
  ReleasePipelineCaseStudy,
  SiteContent,
  SkillTier,
} from '../app/content/content.model';

/**
 * 路由測試用的假內容。刻意和真實內容不同，才能證明畫面上的字來自注入的內容。
 * 每次呼叫回傳新物件；個別測試用展開語法覆寫需要的欄位。
 */
export function fakeSiteContent(): SiteContent {
  return {
    profile: {
      name: '王小明',
      englishName: 'Ming Wang',
      title: '測試用前端工程師',
      positioning: (careerYears) => `這是一句測試用的定位，${careerYears} 年經驗。`,
      description: '測試履歷的摘要。',
      email: 'ming@example.com',
      githubUsername: 'ming-wang',
    },
    experiences: [
      {
        company: '測試科技',
        title: '測試用職稱',
        product: '測試用雲端平台（甲、乙）',
        startMonth: '2024-03',
        // 陣列順序刻意和亮點排序不同，證明畫面依亮點排序排列；帶數字（乙）與定性成果混排。
        // 「怎麼做到的」只填乙（帶數字）與丙（定性），甲沒有，證明這列依資料決定。
        achievements: [
          {
            kind: AchievementKind.Qualitative,
            id: 'test-achievement-c',
            highlightRank: 3,
            title: '測試成果丙',
            summary: '丙的摘要。',
            label: 'feat(test-agent)',
            howItWasDone: '丙的做法說明。',
            caseStudy: {
              path: CaseStudyPath.AgentWorkflow,
              label: '案例研究：測試設計導覽',
            },
          },
          {
            kind: AchievementKind.Qualitative,
            id: 'test-achievement-a',
            highlightRank: 1,
            title: '測試成果甲',
            summary: '甲的摘要。',
            label: 'docs(test)',
            talks: [
              { title: '測試演講一', venue: '測試月會', date: '2025-02', note: '測試用備註' },
              { title: '測試演講二', venue: '測試讀書會', date: '2025-04' },
            ],
          },
          {
            kind: AchievementKind.Metric,
            id: 'test-achievement-b',
            highlightRank: 2,
            title: '測試成果乙',
            summary: '乙的摘要。',
            label: 'perf(test)',
            howItWasDone: '乙的做法說明。',
            caseStudy: {
              path: CaseStudyPath.CalendarPerformance,
              label: '案例研究：測試瓶頸在哪裡',
            },
            metrics: [
              {
                label: '測試載入',
                before: '20 秒',
                after: { value: '2', unit: '秒' },
                change: '縮短約 90%',
              },
              {
                label: '測試互動',
                before: '900 毫秒',
                after: { value: '90', unit: '毫秒' },
                change: '縮短約 90%',
              },
            ],
            evidence: {
              condition: '測試用條件：1,000 筆資料。',
              method: '測試用量測方式。',
            },
          },
        ],
      },
    ],
    projects: [
      { title: '測試作品一', description: '作品一的說明。' },
      { title: '測試作品二', description: '作品二的說明。' },
    ],
    // 鍵的順序刻意和固定順序相反，證明畫面依固定順序排列。
    skills: {
      [SkillTier.Growing]: ['測試延伸技能'],
      [SkillTier.DevOpsAndTools]: ['測試工具甲', '測試工具乙'],
      [SkillTier.Familiar]: ['測試熟悉技能'],
      [SkillTier.Core]: ['測試主力甲', '測試主力乙'],
    },
    certifications: [
      {
        name: '測試雲端認證',
        examCode: 'TS-900',
        earnedMonth: '2024-05',
        expiresMonth: '2026-05',
        verificationUrl: 'https://example.com/verify/123',
      },
    ],
    education: [{ school: '測試大學', department: '測試學系', startYear: 2016, endYear: 2020 }],
    // 帶數字的里程碑指向帶數字的「測試成果乙」，其他是定性里程碑。
    growthStory: [
      {
        years: '2019–20',
        title: '測試階段一',
        story: '階段一的敘事。',
        milestones: [
          {
            kind: MilestoneKind.Qualitative,
            label: 'feat(test)',
            summary: '階段一的定性里程碑',
            date: '2019',
          },
        ],
      },
      {
        years: '2024',
        title: '測試階段二',
        story: '階段二的敘事。',
        milestones: [
          {
            kind: MilestoneKind.Metric,
            label: 'perf(test)',
            summary: '測試載入 20 秒 → 2 秒',
            date: '2024-09',
            achievementId: 'test-achievement-b',
          },
          {
            kind: MilestoneKind.Qualitative,
            label: 'docs(test)',
            summary: '階段二的定性里程碑',
            date: '2024-11',
          },
        ],
      },
    ],
    workingPrinciples: [
      { title: '測試原則一', detail: '原則一的說明。' },
      { title: '測試原則二', detail: '原則二的說明。' },
    ],
    calendarCaseStudy: fakeCalendarCaseStudy(),
    agentWorkflowCaseStudy: fakeAgentWorkflowCaseStudy(),
    releasePipelineCaseStudy: fakeReleasePipelineCaseStudy(),
  };
}

// 兩條 pipeline：第一條的流程圖有同時跑的泳道與發佈步驟、一項做法附示意 YAML；第二條有人工步驟、依序的組與箭頭說明。
function fakeReleasePipelineCaseStudy(): ReleasePipelineCaseStudy {
  return {
    title: '測試發版案例',
    description: '測試發版案例的摘要。',
    ledes: ['測試例行結論。', '測試緊急結論。'],
    scale: [
      { value: '7', label: '個測試套件' },
      { value: '2', label: '個測試專案' },
    ],
    result: {
      label: '測試人工投入',
      before: '約 50 分鐘',
      after: { value: '0', unit: '分鐘' },
      change: '每次省下約 50 分鐘',
    },
    pipelines: [
      {
        tabLabel: '測試例行',
        heading: 'main → qa',
        condition: '測試例行條件',
        flowText: '測試例行流程說明。',
        flow: {
          label: '測試例行流程',
          rows: [
            {
              kind: FlowRowKind.Group,
              label: '測試同時跑',
              arrangement: FlowArrangement.Parallel,
              lanes: [
                {
                  name: '測試泳道甲',
                  steps: [
                    { label: '測試檢查', kind: FlowStepKind.Automated },
                    { label: '測試發佈甲', kind: FlowStepKind.Release, note: '測試小字' },
                  ],
                },
                {
                  name: '測試泳道乙',
                  steps: [{ label: '測試發佈乙', kind: FlowStepKind.Release }],
                },
              ],
            },
            { kind: FlowRowKind.Step, step: { label: '測試等待', kind: FlowStepKind.Automated } },
          ],
        },
        practices: [
          {
            title: '測試做法一',
            text: '測試做法一的說明。',
            codeSamples: [{ caption: '測試 YAML 說明', code: 'stages: []' }],
          },
          { title: '測試做法二', text: '測試做法二的說明。' },
        ],
      },
      {
        tabLabel: '測試緊急',
        heading: 'prod、qa',
        condition: '測試緊急條件',
        flowText: '測試緊急流程說明。',
        flow: {
          label: '測試緊急流程',
          rows: [
            { kind: FlowRowKind.Step, step: { label: '測試人工', kind: FlowStepKind.Manual } },
            {
              kind: FlowRowKind.Group,
              label: '測試依序',
              arrangement: FlowArrangement.Sequential,
              entryNote: '測試通過才往下',
              lanes: [
                { steps: [{ label: 'prod', kind: FlowStepKind.Release }] },
                { steps: [{ label: 'qa', kind: FlowStepKind.Release }] },
              ],
            },
          ],
        },
        practices: [{ title: '測試緊急做法', text: '測試緊急做法的說明。' }],
      },
    ],
    judgement: {
      label: '測試判斷',
      heading: '測試判斷標題',
      intro: '測試判斷前提：',
      points: [
        { title: '測試要點一', text: '要點一的說明。' },
        { title: '測試要點二', text: '要點二的說明。' },
      ],
    },
  };
}

// 六道關卡用不同的名稱與片段，證明每道關卡的內容都來自資料。
function fakeAgentWorkflowCaseStudy(): AgentWorkflowCaseStudy {
  const gateNames = ['測試調查', '測試規格', '測試核准', '測試實作', '測試審查', '測試交付'];
  return {
    title: '測試工作流',
    description: '測試工作流案例的摘要。',
    lede: '測試工作流的一句話。',
    gates: gateNames.map((name) => ({
      name,
      rule: `${name}的規則。`,
      failurePrevented: `${name}防止的失敗。`,
      snippet: { caption: `${name}的片段說明`, code: `- [ ] ${name}的片段` },
    })),
    fieldRecord: {
      intro: '測試實戰紀錄的開場。',
      cases: [
        { context: '測試情境一', outcome: '測試效果一。' },
        { context: '測試情境二', outcome: '測試原估 9 小時約 3 小時完成。' },
      ],
    },
    ruleOriginsIntro: '測試持續優化的開場。',
    ruleOrigins: [
      { failure: '測試失敗一', rule: '測試規則一' },
      { failure: '測試失敗二', rule: '測試規則二' },
    ],
    siteNote: '測試本站附註。',
  };
}

// 兩個階段：第一階段有根因、可控與第三方各一項修正（只有可控那項有示意程式碼與省下的時間），第二階段一項修正。
function fakeCalendarCaseStudy(): CalendarCaseStudy {
  return {
    title: '測試案例研究',
    description: '測試行事曆案例的摘要。',
    lede: '測試案例研究的一句話。',
    methodology: ['測試步驟甲', '測試步驟乙'],
    stages: [
      {
        heading: '測試階段一標題',
        condition: '測試條件：500 筆',
        result: {
          label: '測試初始渲染',
          before: '30 秒',
          after: { value: '3', unit: '秒' },
          change: '縮短約 90%',
        },
        rootCause: {
          paragraphs: ['根因段落。'],
          diagram: {
            title: '測試圖解',
            steps: [
              { title: '測試步驟一', detail: '步驟一補充' },
              { title: '測試步驟二', detail: '步驟二補充' },
              { title: '測試步驟三', detail: '步驟三補充' },
            ],
            loopLabel: '測試循環',
            description: '測試圖解的文字說明。',
          },
        },
        fixes: [
          {
            title: '測試可控修正',
            scope: FixScope.Controllable,
            saving: '省下約 20 秒',
            text: '可控修正的說明。',
            codeSamples: [
              { caption: '測試 Before', code: 'const before = 1;' },
              { caption: '測試 After', code: 'const after = 2;' },
            ],
          },
          { title: '測試第三方緩解', scope: FixScope.ThirdParty, text: '第三方緩解的說明。' },
        ],
      },
      {
        heading: '測試階段二標題',
        condition: '測試條件：800 筆',
        result: {
          label: '測試互動',
          before: '4 秒',
          after: { value: '400', unit: '毫秒' },
          change: '縮短約 90%',
        },
        fixes: [{ title: '測試元件池', scope: FixScope.Controllable, text: '元件池的說明。' }],
      },
    ],
    judgement: {
      label: '測試判斷',
      heading: '測試判斷標題',
      paragraphs: ['判斷段落。'],
    },
    // 每天只放幾筆，jsdom 裡渲染得快；測試不驗證數值大小。
    demo: {
      instructions: '測試操作說明',
      resultCaption: '測試結果標題',
      eventsPerDay: { [DemoViewport.Desktop]: 2, [DemoViewport.Mobile]: 1 },
    },
  };
}

/**
 * 兩段工作經歷的假內容：舊公司排在陣列前面，證明畫面依期間由新到舊排列；
 * 舊公司的成果陣列順序和亮點排序相反，證明每段工作經歷各自依亮點排序。
 */
export function fakeTwoExperienceContent(): SiteContent {
  const content = fakeSiteContent();
  const earlier: Experience = {
    company: '舊公司',
    title: '舊職稱',
    startMonth: '2021-01',
    endMonth: '2024-02',
    achievements: [
      {
        kind: AchievementKind.Qualitative,
        id: 'earlier-achievement-two',
        highlightRank: 5,
        title: '舊公司成果二',
        summary: '舊公司成果二的摘要。',
        label: 'feat(old-two)',
      },
      {
        kind: AchievementKind.Qualitative,
        id: 'earlier-achievement-one',
        highlightRank: 4,
        title: '舊公司成果一',
        summary: '舊公司成果一的摘要。',
        label: 'feat(old-one)',
      },
    ],
  };
  return { ...content, experiences: [earlier, ...content.experiences] };
}
