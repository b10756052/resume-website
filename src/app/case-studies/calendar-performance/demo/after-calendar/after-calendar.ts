import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { FullCalendarComponent, FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions, EventContentArg, EventInput } from '@fullcalendar/core';
import { DateClickArg } from '@fullcalendar/interaction';
import { BASE_CALENDAR_OPTIONS, DemoCalendar, DemoDateClick } from '../demo-calendar';
import { AfterEventChip } from './after-event-chip';

/**
 * 優化後的行事曆，套用案例研究的修正：OnPush 搭配 Signals、選項只設定一次（行程另外由 [events] 傳入）、
 * 用 eventContent callback 自己建立內容元件。
 * 案例研究的閒置元件池沒有放進來：Demo 每次量測都重建月曆，池子用不到（2026-11-30 使用者決定）。
 */
@Component({
  selector: 'app-after-calendar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FullCalendarModule],
  template: `<full-calendar [options]="options" [events]="events()" />`,
})
export class AfterCalendar implements DemoCalendar {
  readonly events = input.required<EventInput[]>();
  /** 點了日期格子；選取由頁面畫出遮罩後呼叫 selectDate()。 */
  readonly dateClicked = output<DemoDateClick>();

  private readonly calendar = viewChild.required(FullCalendarComponent);

  /** 內容元件建立在這個容器裡，月曆拆掉時一起銷毀。 */
  private readonly viewContainer = inject(ViewContainerRef);

  // 選取的日期交給套件自己的選取標示，點日期不必重設選項；點按鈕時不取消選取。
  protected readonly options: CalendarOptions = {
    ...BASE_CALENDAR_OPTIONS,
    unselectAuto: false,
    eventContent: (arg: EventContentArg) => this.renderEvent(arg),
    dateClick: (arg: DateClickArg) =>
      this.dateClicked.emit({ date: arg.dateStr, clickedAt: arg.jsEvent.timeStamp }),
  };

  // 觸控裝置上要長按才會觸發套件的選取（selectable），所以直接呼叫 select()，手機點一下也有選取標示。
  selectDate(date: string): void {
    this.calendar().getApi().select(date);
  }

  // 和案例研究的示意程式碼一致：自己建立內容元件，直接交出 DOM 節點。
  private renderEvent(arg: EventContentArg): { domNodes: Node[] } {
    const chip = this.viewContainer.createComponent(AfterEventChip);
    chip.setInput('time', arg.timeText);
    chip.setInput('content', arg.event.title);
    // 套件拿到節點就量高度排版，內容要先畫好，不能等下一輪變更偵測。
    chip.changeDetectorRef.detectChanges();
    return { domNodes: [chip.location.nativeElement] };
  }
}
