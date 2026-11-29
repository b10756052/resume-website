import { AchievementKind, SiteContent } from './content.model';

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
      // 共用日期元件不列為成果，只在「工作方式」當例證。
      achievements: [
        {
          kind: AchievementKind.Metric,
          highlightRank: 1,
          title: '行事曆效能優化與重構',
          summary: '2,100 筆行程的行事曆，打開不用再等 15 秒；點日期格子也不再卡頓。',
          period: '2026-04～06',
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
            condition: '初始載入約 2,100 筆行程（約 70 筆 × 31 天）；互動約 3,100 筆行程',
            method: '正式產品環境，DevTools Performance；Chrome、Edge、Firefox 都能重現',
            scope: '兩個階段都由本人獨立完成：找出瓶頸、修正並量測',
          },
        },
        {
          kind: AchievementKind.Metric,
          highlightRank: 2,
          title: '共用套件切版流程自動化',
          summary: '原本要有人盯著約 60 分鐘的例行切版，現在按一下就在背景跑完。',
          period: '2026-09～11',
          metrics: [
            {
              label: '每次切版的人工投入',
              before: '約 60 分鐘',
              after: { value: '0', unit: '分鐘' },
              change: '每次切版省下約 1 小時人力',
            },
          ],
          evidence: {
            condition: '每個衝刺固定執行的「開發 → 測試」切版',
            method: '對照手動流程與 pipeline 的人工投入；pipeline 在背景執行約 30 分鐘',
            scope: '本人設計並實作 pipeline',
          },
        },
        {
          kind: AchievementKind.Metric,
          highlightRank: 3,
          title: 'App 開發的打包流程自動化',
          summary:
            '在 App 專案開發時，每改一次程式碼都要等重新打包才看得到效果。改寫成 watch 增量建置加自動壓縮後，改碼到看見結果的等待約減半，提升整個前端團隊的開發效率；列入團隊 OKR 成果。',
          period: '2026-02',
          metrics: [
            {
              label: '每次改碼後的建置＋壓縮',
              before: '約 1 分鐘以上',
              after: { value: '25–30', unit: '秒' },
              change: '等待約減半',
            },
          ],
          evidence: {
            condition:
              'App 專案日常開發：修改程式碼後，從開始建置到壓縮完成、可以在模擬器或實機載入',
            method:
              '本機開發環境，用碼錶實際計時；原本是每次刪除建置結果、從頭完整建置再壓縮，改寫後是 watch 增量建置加自動壓縮',
            scope: '本人重寫整套流程',
          },
        },
        {
          kind: AchievementKind.Qualitative,
          highlightRank: 4,
          title: '架構整合與程式碼品質',
          summary:
            '把表單欄位間分散的多條溝通資料流，整合成統一的溝通邏輯層，降低重複與維護成本。',
          period: '2026-07～09',
        },
        {
          kind: AchievementKind.Qualitative,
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
          kind: AchievementKind.Qualitative,
          highlightRank: 6,
          title: '往後端延伸',
          summary: '開始處理後端議題，以 C# 修正商業邏輯為主，並建好本機後端整合環境。',
          period: '2026 下半年起',
        },
      ],
    },
  ],
};
