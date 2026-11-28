import { SiteContent } from './content.model';

// 內容只取自 notes/content/ 已確認的草稿，並遵守其去識別化規則（這個檔案會進公開 repo）。
export const siteContent: SiteContent = {
  profile: {
    name: '蘇志傑',
    englishName: 'Jay Su',
    title: 'Angular 前端工程師',
    positioning: '專注效能與可維護性的 Angular 前端工程師，也把團隊的重複工作變成自動化流程。',
    email: 'b10756052@gmail.com',
    githubUsername: 'b10756052',
    // 個人照待本人提供；網站網址部署到 GitHub Pages 後再填。
  },
};
