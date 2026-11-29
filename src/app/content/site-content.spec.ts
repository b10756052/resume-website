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
    '「%s」的證據（條件、量測方式，有團隊分工時含分工）與每組數字都有填',
    (_title, achievement) => {
      expect(emptyFields({ ...achievement.evidence })).toEqual([]);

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
});

// 回傳空白欄位的名稱，測試失敗時直接看得出缺哪一欄。選填欄位沒填（undefined）不算空白，有填就不能是空字串。
function emptyFields(fields: Readonly<Record<string, string | undefined>>): string[] {
  return Object.entries(fields)
    .filter(([, text]) => text !== undefined && text.trim() === '')
    .map(([name]) => name);
}
