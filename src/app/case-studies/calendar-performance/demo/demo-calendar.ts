import { CalendarOptions, EventInput } from '@fullcalendar/core';
import zhTwLocale from '@fullcalendar/core/locales/zh-tw';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

/** Demo 的兩種模式：優化前重現案例研究的問題，優化後套用案例研究的修正。 */
export enum DemoMode {
  Before = 'before',
  After = 'after',
}

/** 讀者點了日期格子：點的是哪一天、點擊事件發生的時間（給頁面量回應時間）。 */
export interface DemoDateClick {
  readonly date: string;
  readonly clickedAt: number;
}

/** 兩種行事曆都提供的選取日期；頁面先畫出遮罩，再呼叫它讓月曆處理選取。 */
export interface DemoCalendar {
  selectDate(date: string): void;
}

/** 固定畫 2026 年 12 月：31 天，和案例研究「約 70 筆 × 31 天」的測試條件一致，也不隨今天的日期變動。 */
const DEMO_MONTH = '2026-12';
const DAYS_IN_DEMO_MONTH = 31;

/** 假行程的標題輪流使用；長短混合，月曆格子裡有些會被截斷，才看得出截斷判斷的成本。 */
const EVENT_TITLES = [
  '週會',
  '客戶需求訪談與報價確認',
  '設計審查',
  '跨部門專案同步會議（行銷、業務、產品）',
  '一對一',
  '季度規劃',
  '程式碼審查',
  '供應商合約續約討論',
  '新人導覽',
  '系統上線演練與回滾計畫確認',
];

/** 行程從早上 8 點開始，每 10 分鐘一筆。 */
const FIRST_EVENT_MINUTE = 8 * 60;
const EVENT_INTERVAL_MINUTES = 10;

/** 兩種模式共用的選項：月檢視、每天的行程全部列出（月曆放在固定高度、內部捲動的框裡）。 */
export const BASE_CALENDAR_OPTIONS: CalendarOptions = {
  plugins: [dayGridPlugin, interactionPlugin],
  locale: zhTwLocale,
  initialView: 'dayGridMonth',
  initialDate: `${DEMO_MONTH}-01`,
  // 只畫固定的一個月，不需要月份標題與換月按鈕。
  headerToolbar: false,
  height: 'auto',
  fixedWeekCount: false,
  dayMaxEvents: false,
  eventTimeFormat: { hour: '2-digit', minute: '2-digit', hour12: false },
};

/** 整個月的假行程，每天 `eventsPerDay` 筆；id 在整個月中不重複。 */
export function buildDemoEvents(eventsPerDay: number): EventInput[] {
  return Array.from({ length: DAYS_IN_DEMO_MONTH * eventsPerDay }, (_, index) => {
    const day = Math.floor(index / eventsPerDay) + 1;
    const minute = FIRST_EVENT_MINUTE + (index % eventsPerDay) * EVENT_INTERVAL_MINUTES;
    return {
      id: `event-${index}`,
      title: EVENT_TITLES[index % EVENT_TITLES.length],
      start: `${DEMO_MONTH}-${pad(day)}T${pad(Math.floor(minute / 60))}:${pad(minute % 60)}`,
    };
  });
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}
