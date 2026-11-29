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
  experiences: [
    {
      company: '一等一科技',
      title: 'Angular 前端工程師',
      startMonth: '2023-08',
      // 亮點排序 1～3 留給帶數字的成果（行事曆效能、切版自動化、App 打包），見 ticket 04。
      // 共用日期元件不列為成果，只在「工作方式」當例證。
      achievements: [
        {
          highlightRank: 4,
          title: '架構整合與程式碼品質',
          summary:
            '把表單欄位間分散的多條溝通資料流，整合成統一的溝通邏輯層，降低重複與維護成本。',
          period: '2026-07～09',
        },
        {
          highlightRank: 5,
          title: '知識分享與團隊影響力',
          summary:
            '為新人與初階工程師做 Code Review 與開發協助；負責新人教育訓練；把本機環境與機制寫成團隊文件。',
          period: '2025～2026',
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
          highlightRank: 6,
          title: '往後端延伸',
          summary: '開始處理後端議題，以 C# 修正商業邏輯為主，並建好本機後端整合環境。',
          period: '2026 下半年起',
        },
      ],
    },
  ],
};
