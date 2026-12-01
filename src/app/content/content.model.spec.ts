import { Achievement, AchievementKind, Milestone, MilestoneKind } from './content.model';

// 「沒有證據就不能有數字」的第一道防線在編譯期：下面每個 @ts-expect-error 都是刻意寫錯的成果，
// 型別沒擋下來時 @ts-expect-error 會變成多餘的指令，測試建置就會失敗。
const base = {
  id: 'test',
  highlightRank: 1,
  title: '標題',
  summary: '摘要。',
  label: 'feat(test)',
};
const metric = {
  label: '載入',
  before: '10 秒',
  after: { value: '1', unit: '秒' },
  change: '縮短約 90%',
};
const evidence = {
  condition: '1,000 筆資料',
  method: 'DevTools Performance',
};

const howItWasDone = '先量測再修正。';

// @ts-expect-error 帶數字的成果缺少證據
const metricWithoutEvidence: Achievement = {
  ...base,
  kind: AchievementKind.Metric,
  metrics: [metric],
  howItWasDone,
};

// 量測說明接在「怎麼做到的」下面，帶數字的成果少了做法，量測說明就沒地方放。
// @ts-expect-error 帶數字的成果缺少做法
const metricWithoutHowItWasDone: Achievement = {
  ...base,
  kind: AchievementKind.Metric,
  metrics: [metric],
  evidence,
};

const metricWithoutNumbers: Achievement = {
  ...base,
  kind: AchievementKind.Metric,
  // @ts-expect-error 帶數字的成果至少要有一組數字
  metrics: [],
  evidence,
  howItWasDone,
};

const metricWithIncompleteEvidence: Achievement = {
  ...base,
  kind: AchievementKind.Metric,
  metrics: [metric],
  // @ts-expect-error 證據少了量測方式
  evidence: { condition: evidence.condition },
  howItWasDone,
};

const qualitativeWithNumbers: Achievement = {
  ...base,
  kind: AchievementKind.Qualitative,
  // @ts-expect-error 定性成果不得帶數字
  metrics: [metric],
};

// @ts-expect-error 定性成果不放證據
const qualitativeWithEvidence: Achievement = {
  ...base,
  kind: AchievementKind.Qualitative,
  evidence,
};

describe('成果的型別：沒有證據就不能有數字', () => {
  it('合法的帶數字成果與定性成果都能編譯', () => {
    const valid: Achievement[] = [
      { ...base, kind: AchievementKind.Metric, metrics: [metric, metric], evidence, howItWasDone },
      { ...base, kind: AchievementKind.Qualitative },
    ];

    expect(valid).toHaveLength(2);
  });

  it('「怎麼做到的」帶數字的成果必填、定性成果選填；團隊分工只在有分工時才填', () => {
    const valid: Achievement[] = [
      {
        ...base,
        kind: AchievementKind.Metric,
        metrics: [metric],
        evidence: { ...evidence, teamSplit: '本人負責前端，後端由同事完成' },
        howItWasDone,
      },
      { ...base, kind: AchievementKind.Qualitative, howItWasDone: '整合成一層。' },
    ];

    expect(valid).toHaveLength(2);
  });

  it('刻意寫錯的成果都被型別擋下（見檔案上方的 @ts-expect-error）', () => {
    // 只為了讓上面的範例被引用；真正的檢查發生在編譯期。
    expect([
      metricWithoutEvidence,
      metricWithoutHowItWasDone,
      metricWithoutNumbers,
      metricWithIncompleteEvidence,
      qualitativeWithNumbers,
      qualitativeWithEvidence,
    ]).toHaveLength(6);
  });
});

const milestoneBase = { label: 'perf(test)', summary: '摘要', date: '2026-04' };

// @ts-expect-error 帶數字的里程碑沒有指向成果
const metricMilestoneWithoutAchievement: Milestone = {
  ...milestoneBase,
  kind: MilestoneKind.Metric,
};

// @ts-expect-error 定性里程碑不連到成果
const qualitativeMilestoneWithAchievement: Milestone = {
  ...milestoneBase,
  kind: MilestoneKind.Qualitative,
  achievementId: 'calendar',
};

describe('里程碑的型別：帶數字就要指向成果', () => {
  it('合法的帶數字與定性里程碑都能編譯', () => {
    const valid: Milestone[] = [
      { ...milestoneBase, kind: MilestoneKind.Metric, achievementId: 'calendar' },
      { ...milestoneBase, kind: MilestoneKind.Qualitative },
    ];

    expect(valid).toHaveLength(2);
  });

  it('刻意寫錯的里程碑都被型別擋下（見上方的 @ts-expect-error）', () => {
    expect([metricMilestoneWithoutAchievement, qualitativeMilestoneWithAchievement]).toHaveLength(
      2,
    );
  });
});
