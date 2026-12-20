import {
  AchievementKind,
  CaseStudyPath,
  MetricAchievement,
  MetricMilestone,
  MilestoneKind,
  QualitativeMilestone,
} from './content.model';
import { siteContent } from './site-content';

// 「沒有證據就不能有數字」的第二道防線：型別擋得住缺欄位，擋不住空字串與重複的亮點排序，
// 所以部署前（CI 的 npm test）再掃一次真實內容。
describe('真實內容完整性', () => {
  const achievements = siteContent.experiences.flatMap((experience) => experience.achievements);
  const metricAchievements = achievements.filter(
    (achievement): achievement is MetricAchievement => achievement.kind === AchievementKind.Metric,
  );

  it('有帶數字的成果可以檢查', () => {
    expect(metricAchievements.length).toBeGreaterThan(0);
  });

  it.each(metricAchievements.map((achievement) => [achievement.title, achievement] as const))(
    '「%s」的證據（條件、量測方式，有團隊分工時含分工）與每組數字都有填',
    (_title, achievement) => {
      expect(emptyFields({ ...achievement.evidence })).toEqual([]);
      // 量測說明照原樣接成一句：條件結尾帶「。」或「，」，量測方式結尾帶「。」，不用「；」硬接。
      expect(achievement.evidence.condition).toMatch(/[。，]$/);
      expect(achievement.evidence.method).toMatch(/。$/);
      expect(`${achievement.evidence.condition}${achievement.evidence.method}`).not.toContain('；');

      for (const { after, ...metric } of achievement.metrics) {
        expect(emptyFields({ ...metric, ...after })).toEqual([]);
      }
    },
  );

  it.each(achievements.map((achievement) => [achievement.title, achievement] as const))(
    '「%s」有填「怎麼做到的」時不是空白',
    (_title, achievement) => {
      expect(emptyFields({ howItWasDone: achievement.howItWasDone })).toEqual([]);
    },
  );

  it('亮點排序值在全部成果中不重複', () => {
    const ranks = achievements.map((achievement) => achievement.highlightRank);

    expect(new Set(ranks).size).toBe(ranks.length);
  });

  // 成果 id 是里程碑連過來的錨點，也組成展開列的 id，重複會連錯或讓 aria-controls 指錯。
  it('成果 id 在全部成果中不重複', () => {
    const ids = achievements.map((achievement) => achievement.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});

// 里程碑的數字要找得到證據：型別只保證帶數字的里程碑有填 achievementId，
// 指向的成果存在而且帶證據、定性里程碑沒有偷寫數字，要掃真實內容才知道。
describe('真實內容完整性：成長歷程', () => {
  const milestones = siteContent.growthStory.flatMap((stage) => stage.milestones);
  const metricMilestones = milestones.filter(
    (milestone): milestone is MetricMilestone => milestone.kind === MilestoneKind.Metric,
  );
  const qualitativeMilestones = milestones.filter(
    (milestone): milestone is QualitativeMilestone => milestone.kind === MilestoneKind.Qualitative,
  );
  const achievements = siteContent.experiences.flatMap((experience) => experience.achievements);
  const metricAchievementIds = achievements
    .filter((achievement) => achievement.kind === AchievementKind.Metric)
    .map((achievement) => achievement.id);

  it('有帶數字的里程碑可以檢查', () => {
    expect(metricMilestones.length).toBeGreaterThan(0);
  });

  it.each(metricMilestones.map((milestone) => [milestone.summary, milestone] as const))(
    '「%s」指向存在且帶證據的成果',
    (_summary, milestone) => {
      expect(metricAchievementIds).toContain(milestone.achievementId);
    },
  );

  // 工作經歷的時間欄和里程碑用同一個標籤當對照，改了一邊忘了另一邊，讀者點過去會對不上。
  it.each(metricMilestones.map((milestone) => [milestone.label, milestone] as const))(
    '里程碑「%s」和它連到的成果用同一個標籤',
    (_label, milestone) => {
      const achievement = achievements.find(({ id }) => id === milestone.achievementId);

      expect(achievement?.label).toBe(milestone.label);
    },
  );

  // 2026 的里程碑寫到月份（衝刺約 3 週，推算得到月份）。
  it.each(
    milestones
      .filter((milestone) => milestone.date.startsWith('2026'))
      .map((milestone) => [milestone.summary, milestone.date] as const),
  )('2026 的里程碑「%s」寫到月份', (_summary, date) => {
    expect(date).toMatch(/^2026-\d{2}/);
  });

  it.each(qualitativeMilestones.map((milestone) => [milestone.summary] as const))(
    '定性里程碑「%s」的摘要不含數字',
    (summary) => {
      expect(summary).not.toMatch(/\d/);
    },
  );
});

// 案例研究頁只從成果連過去，沒有成果連到的頁面讀者找不到。
describe('真實內容完整性：案例研究', () => {
  it.each(Object.values(CaseStudyPath).map((path) => [path] as const))(
    '有成果連到案例研究頁「%s」',
    (path) => {
      const linkedPaths = siteContent.experiences
        .flatMap((experience) => experience.achievements)
        .map((achievement) => achievement.caseStudy?.path);

      expect(linkedPaths).toContain(path);
    },
  );

  // 六道關卡的順序，也是頁面上關卡列的順序。
  it('Agent 工作流依序是調查、規格、核准、實作、審查、交付六道關卡', () => {
    const names = siteContent.agentWorkflowCaseStudy.gates.map((gate) => gate.name);

    expect(names).toEqual(['調查', '規格', '核准', '實作', '審查', '交付']);
  });
});

// 回傳空白欄位的名稱，測試失敗時直接看得出缺哪一欄。選填欄位沒填（undefined）不算空白，有填就不能是空字串。
function emptyFields(fields: Readonly<Record<string, string | undefined>>): string[] {
  return Object.entries(fields)
    .filter(([, text]) => text !== undefined && text.trim() === '')
    .map(([name]) => name);
}
