import { SiteContent } from '../app/content/content.model';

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
      positioning: '這是一句測試用的定位。',
      email: 'ming@example.com',
      githubUsername: 'ming-wang',
    },
    experiences: [
      {
        company: '測試科技',
        title: '測試用職稱',
        startMonth: '2024-03',
        // 陣列順序刻意和亮點排序不同，證明畫面依亮點排序排列。
        achievements: [
          { highlightRank: 3, title: '測試成果丙', summary: '丙的摘要。', period: '2025-01' },
          {
            highlightRank: 1,
            title: '測試成果甲',
            summary: '甲的摘要。',
            period: '2025-06',
            talks: [
              { title: '測試演講一', venue: '測試月會', date: '2025-02', note: '測試用備註' },
              { title: '測試演講二', venue: '測試讀書會', date: '2025-04' },
            ],
          },
          { highlightRank: 2, title: '測試成果乙', summary: '乙的摘要。', period: '2024-09' },
        ],
      },
    ],
  };
}
