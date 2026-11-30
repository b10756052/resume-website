import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions, DayCellContentArg, EventInput } from '@fullcalendar/core';
import { DateClickArg } from '@fullcalendar/interaction';
import { BASE_CALENDAR_OPTIONS, DemoCalendar, DemoDateClick } from '../demo-calendar';
import { BeforeEventChip } from './before-event-chip';

/**
 * 優化前的行事曆，重現案例研究的問題：
 * Eager（舊版的預設）變更偵測、行程內容寫在 ng-template 交給套件渲染（每次都新建）、
 * 選取的日期寫在選項裡，點日期時重新設定選項。
 */
@Component({
  selector: 'app-before-calendar',
  // 優化前刻意重現案例研究的問題：Eager 讓每一輪變更偵測都檢查這個元件。
  // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
  changeDetection: ChangeDetectionStrategy.Eager,
  // 選取日期的 class 加在套件產生的格子上，元件樣式的封裝管不到，所以不封裝、用元件標籤限定範圍。
  encapsulation: ViewEncapsulation.None,
  imports: [FullCalendarModule, BeforeEventChip],
  templateUrl: './before-calendar.html',
  styles: `
    app-before-calendar .fc .fc-daygrid-day.is-selected {
      background-color: var(--fc-highlight-color);
    }
  `,
})
export class BeforeCalendar implements DemoCalendar {
  readonly events = input.required<EventInput[]>();
  /** 點了日期格子；選取由頁面畫出遮罩後呼叫 selectDate()。 */
  readonly dateClicked = output<DemoDateClick>();

  protected readonly options = signal(this.buildOptions(null));

  // 每次選日期都組出新的選項物件（callback 也是新的）重新設定，套件因此整個重新渲染；同一天再點一次也一樣。
  selectDate(date: string): void {
    this.options.set(this.buildOptions(date));
  }

  private buildOptions(selected: string | null): CalendarOptions {
    return {
      ...BASE_CALENDAR_OPTIONS,
      dayCellClassNames: (arg: DayCellContentArg) =>
        toDateString(arg.date) === selected ? ['is-selected'] : [],
      dateClick: (arg: DateClickArg) =>
        this.dateClicked.emit({ date: arg.dateStr, clickedAt: arg.jsEvent.timeStamp }),
    };
  }
}

/** 和 DateClickArg.dateStr 同樣的 YYYY-MM-DD；月檢視的格子是當地時間的午夜。 */
function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}
