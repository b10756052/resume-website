import { AchievementKind, MetricAchievement } from './content.model';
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
    '「%s」的證據與每組數字都有填',
    (_title, achievement) => {
      expect(emptyFields({ ...achievement.evidence })).toEqual([]);

      for (const { after, ...metric } of achievement.metrics) {
        expect(emptyFields({ ...metric, ...after })).toEqual([]);
      }
    },
  );

  it('亮點排序值在全部成果中不重複', () => {
    const ranks = achievements.map((achievement) => achievement.highlightRank);

    expect(new Set(ranks).size).toBe(ranks.length);
  });
});

// 回傳空白欄位的名稱，測試失敗時直接看得出缺哪一欄。
function emptyFields(fields: Readonly<Record<string, string>>): string[] {
  return Object.entries(fields)
    .filter(([, text]) => text.trim() === '')
    .map(([name]) => name);
}
