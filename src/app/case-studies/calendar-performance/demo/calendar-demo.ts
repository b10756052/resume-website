import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DemoViewport } from '../../../content/content.model';
import { SITE_CONTENT } from '../../../content/site-content.token';
import { AfterCalendar } from './after-calendar/after-calendar';
import { BeforeCalendar } from './before-calendar/before-calendar';
import { buildDemoEvents, DemoCalendar, DemoDateClick, DemoMode } from './demo-calendar';

/** Demo 量的兩個數字，對應案例研究的兩個階段。 */
enum DemoMetric {
  InitialRender = 'initial-render',
  DateClick = 'date-click',
}

/** 某個模式最近一次量到的某個數字。 */
interface Measurement {
  readonly mode: DemoMode;
  readonly metric: DemoMetric;
  readonly milliseconds: number;
}

interface ResultRow {
  readonly label: string;
  /** 依 MODE_ORDER 排列；還沒量過是「—」。 */
  readonly cells: readonly string[];
}

/** 和版面的手機斷點（src/styles/_breakpoints.scss 的 $mobile-max）一致。 */
const MOBILE_MAX_WIDTH = 860;

/**
 * 行事曆案例研究「親手試試」tab 裡的 Demo：切換優化前後、量測初始渲染與點選日期的回應。
 * 案例研究頁用 @defer 在切到這個 tab 時才載入，FullCalendar 只打包進那個延遲載入的區塊，也只在瀏覽器渲染。
 */
@Component({
  selector: 'app-calendar-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BeforeCalendar, AfterCalendar],
  templateUrl: './calendar-demo.html',
  styleUrl: './calendar-demo.scss',
})
export class CalendarDemo {
  /** 切換鈕與結果表的欄位順序：先優化前、再優化後。 */
  private static readonly MODE_ORDER: readonly DemoMode[] = [DemoMode.Before, DemoMode.After];
  private static readonly MODE_LABELS: Readonly<Record<DemoMode, string>> = {
    [DemoMode.Before]: '優化前',
    [DemoMode.After]: '優化後',
  };
  /** 結果表的列順序和案例研究的階段一致：先初始渲染、再點選日期。 */
  private static readonly METRIC_ORDER: readonly DemoMetric[] = [
    DemoMetric.InitialRender,
    DemoMetric.DateClick,
  ];
  private static readonly METRIC_LABELS: Readonly<Record<DemoMetric, string>> = {
    [DemoMetric.InitialRender]: '初始渲染',
    [DemoMetric.DateClick]: '點選日期的回應',
  };
  private static readonly NUMBER_FORMAT = new Intl.NumberFormat('zh-TW', {
    maximumFractionDigits: 0,
  });

  protected readonly demo = inject(SITE_CONTENT).calendarCaseStudy.demo;
  protected readonly DemoMode = DemoMode;

  /** 渲染後才讀得到視窗寬度；在那之前控制項保持停用、不畫月曆。 */
  private readonly viewport = signal<DemoViewport | null>(null);
  protected readonly ready = computed(() => this.viewport() !== null);
  protected readonly mode = signal(DemoMode.After);
  /** 正在量哪個數字；沒在量是 null。 */
  private readonly measuring = signal<DemoMetric | null>(null);
  /**
   * 量初始渲染時停用控制項。點日期的量測不改按鈕（優化後只要幾格畫面，按鈕文字與樣式會閃一下），
   * 那段期間的點擊由各方法的 guard 擋掉。
   */
  protected readonly renderingCalendar = computed(
    () => this.measuring() === DemoMetric.InitialRender,
  );
  /** 量測中（含點日期）月曆蓋上遮罩，讀者點不到月曆；渲染後才讀得到視窗寬度，在那之前也蓋著。 */
  protected readonly showMask = computed(() => !this.ready() || this.measuring() !== null);
  private readonly beforeCalendar = viewChild(BeforeCalendar);
  private readonly afterCalendar = viewChild(AfterCalendar);
  protected readonly rerenderLabel = computed(() =>
    this.renderingCalendar() ? '量測中…' : '重新渲染',
  );
  /**
   * 月曆在不在畫面上。量初始渲染時先拿掉舊的月曆、再建立新的，計時算的是「建立月曆到畫完」；
   * 不用清空行程再放回去：優化前每移除一筆都跑一次變更偵測，清空就要好幾秒，讀者實際等的比量到的久。
   */
  protected readonly calendarShown = signal(false);
  /** 每個模式、每個數字只留最近一次；最後一筆就是最近一次的量測。 */
  private readonly measurements = signal<readonly Measurement[]>([]);

  /** 整個月的假行程，筆數依視窗寬度決定。 */
  protected readonly monthEvents = computed(() => {
    const viewport = this.viewport();
    return viewport ? buildDemoEvents(this.demo.eventsPerDay[viewport]) : [];
  });
  /** 結果表標題後面的約略筆數，取到百位（例如桌機「約 2,100 筆行程」、手機「約 1,000 筆行程」），不寫確切數字。 */
  protected readonly approximateCount = computed(() => {
    const events = this.monthEvents().length;
    if (events === 0) {
      return '';
    }
    const rounded = Math.round(events / 100) * 100;
    return `約 ${CalendarDemo.NUMBER_FORMAT.format(rounded)} 筆行程`;
  });

  protected readonly modeButtons = CalendarDemo.MODE_ORDER.map((mode) => ({
    mode,
    label: CalendarDemo.MODE_LABELS[mode],
  }));

  protected readonly resultRows = computed<readonly ResultRow[]>(() =>
    CalendarDemo.METRIC_ORDER.map((metric) => ({
      label: CalendarDemo.METRIC_LABELS[metric],
      cells: CalendarDemo.MODE_ORDER.map((mode) => this.resultText(mode, metric)),
    })),
  );

  /** 給 aria-live 念出最近一次的結果，例如「優化前・初始渲染：1,234 毫秒」。 */
  protected readonly announcement = computed(() => {
    const latest = this.measurements().at(-1);
    if (!latest) {
      return '';
    }
    const mode = CalendarDemo.MODE_LABELS[latest.mode];
    const metric = CalendarDemo.METRIC_LABELS[latest.metric];
    return `${mode}・${metric}：${this.formatMilliseconds(latest.milliseconds)}`;
  });

  constructor() {
    afterNextRender(() => {
      this.viewport.set(
        window.innerWidth <= MOBILE_MAX_WIDTH ? DemoViewport.Mobile : DemoViewport.Desktop,
      );
      void this.warmUpThenMeasure();
    });
  }

  /**
   * 打開 Demo 時先不計時渲染一次（暖身）再量：開頁後第一次渲染時程式還沒被瀏覽器最佳化，
   * 第一個數字會偏高一到三成（2026-11-30 實測）。
   */
  private async warmUpThenMeasure(): Promise<void> {
    await this.showRendering();
    this.calendarShown.set(true);
    await nextPaint();
    await this.measureInitialRender();
  }

  // 量測中按鈕只標 aria-disabled（不用 disabled），焦點才不會掉；所以入口方法都要自己擋掉量測中的點擊。
  protected async selectMode(mode: DemoMode): Promise<void> {
    if (this.measuring() !== null || mode === this.mode()) {
      return;
    }
    // 換模式會換掉整個月曆；先拿掉舊的，新的等計時開始才建立（否則換模式當下就會先渲染一次）。
    this.mode.set(mode);
    this.calendarShown.set(false);
    await this.showRendering();
    await this.measureInitialRender();
  }

  protected async rerender(): Promise<void> {
    if (this.measuring() !== null) {
      return;
    }
    await this.showRendering();
    await this.measureInitialRender();
  }

  /** 先讓「量測中…」與遮罩畫出來再做要等的工作（拿掉、重建月曆），讀者一按就看到回饋。 */
  private async showRendering(): Promise<void> {
    this.measuring.set(DemoMetric.InitialRender);
    await nextPaint();
  }

  /** 初始渲染：從建立月曆（含整個月的行程）到畫面畫完。先拿掉舊的月曆並等畫面更新，計時才不含拆掉的時間。 */
  private async measureInitialRender(): Promise<void> {
    this.calendarShown.set(false);
    await nextPaint();
    const start = performance.now();
    this.calendarShown.set(true);
    await nextPaint();
    this.record(DemoMetric.InitialRender, performance.now() - start);
    this.measuring.set(null);
  }

  /**
   * 點選日期的回應：從點擊事件發生到選取畫完。先畫出遮罩（讀者點下去就看到「量測中…」），
   * 再讓月曆處理選取；優化前卡住的就是這一步。兩種模式都多算約一格畫面。量測中點的日期不算。
   */
  protected async measureDateClick(click: DemoDateClick): Promise<void> {
    if (this.measuring() !== null) {
      return;
    }
    this.measuring.set(DemoMetric.DateClick);
    await nextPaint();
    this.activeCalendar()?.selectDate(click.date);
    await nextPaint();
    this.record(DemoMetric.DateClick, performance.now() - click.clickedAt);
    this.measuring.set(null);
  }

  private activeCalendar(): DemoCalendar | undefined {
    return this.beforeCalendar() ?? this.afterCalendar();
  }

  private record(metric: DemoMetric, milliseconds: number): void {
    const mode = this.mode();
    this.measurements.update((list) => [
      ...list.filter((item) => item.mode !== mode || item.metric !== metric),
      { mode, metric, milliseconds },
    ]);
  }

  private resultText(mode: DemoMode, metric: DemoMetric): string {
    const found = this.measurements().find((item) => item.mode === mode && item.metric === metric);
    return found ? CalendarDemo.NUMBER_FORMAT.format(found.milliseconds) : '—';
  }

  private formatMilliseconds(milliseconds: number): string {
    return `${CalendarDemo.NUMBER_FORMAT.format(milliseconds)} 毫秒`;
  }
}

/**
 * 等到畫面畫完：requestAnimationFrame 在這一格繪製前執行，裡面排的 setTimeout 在繪製後才執行。
 * 量測的終點就是這個時間點。
 */
function nextPaint(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
}
