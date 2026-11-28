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
  };
}
