import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Project } from '../../content/content.model';
import { SiteNav } from '../../shared/site-nav/site-nav';

/** 主頁各區塊的錨點 id，和各區塊 template 上的 `id` 一致（路由測試檢查每個連結都找得到區塊）。 */
enum SectionId {
  Experience = 'experience',
  Projects = 'projects',
  Skills = 'skills',
  Credentials = 'credentials',
  About = 'about',
  Contact = 'contact',
}

interface SectionLink {
  readonly id: SectionId;
  readonly label: string;
}

type SectionLinkView = SectionLink & { readonly href: string };

/** 履歷頁的浮動頂欄：全站導覽膠囊裡多放一排區塊連結；手機（≤860px）把區塊連結收進「目錄」按鈕展開的目錄卡片。 */
@Component({
  selector: 'app-top-bar',
  imports: [SiteNav],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.scss',
  host: {
    '(document:keydown.escape)': 'closeMenuByEscape()',
    '(document:click)': 'closeMenuByOutsideClick($event)',
  },
})
export class TopBar {
  /** 導覽順序和主頁區塊順序一致（抬頭不列）。 */
  private static readonly SECTION_LINKS: readonly SectionLink[] = [
    { id: SectionId.Experience, label: '工作經歷' },
    { id: SectionId.Projects, label: '作品' },
    { id: SectionId.Skills, label: '技能' },
    { id: SectionId.Credentials, label: '證照與學歷' },
    { id: SectionId.About, label: '關於我' },
    { id: SectionId.Contact, label: '聯絡' },
  ];

  readonly projects = input.required<readonly Project[]>();

  // 沒有作品時作品區塊整個不出現，連結也一起拿掉，導覽才不會指向不存在的區塊。
  protected readonly links = computed<readonly SectionLinkView[]>(() =>
    TopBar.SECTION_LINKS.filter(
      (link) => link.id !== SectionId.Projects || this.projects().length > 0,
    ).map((link) => ({ ...link, href: `#${link.id}` })),
  );

  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly menu = viewChild.required<ElementRef<HTMLElement>>('menu');

  protected readonly menuOpen = signal(false);
  protected readonly menuButtonLabel = computed(() => (this.menuOpen() ? '關閉目錄' : '目錄'));

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected closeMenuByEscape(): void {
    // 目錄沒展開時按 Esc 不該把焦點從別處搶到按鈕上。
    if (!this.menuOpen()) {
      return;
    }
    this.closeMenu();
    this.menuButton().nativeElement.focus();
  }

  // 按鈕與目錄裡的點擊由它們自己處理（開合、點連結收合），這裡只管目錄以外的地方。
  protected closeMenuByOutsideClick(event: MouseEvent): void {
    const target = event.target;
    if (
      target instanceof Node &&
      (this.menuButton().nativeElement.contains(target) ||
        this.menu().nativeElement.contains(target))
    ) {
      return;
    }
    this.closeMenu();
  }
}
