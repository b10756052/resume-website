import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Profile, Project } from '../../content/content.model';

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

/** sticky 頂欄：左側姓名，右側區塊導覽；30 秒模式按鈕在 ticket 08 加到導覽右端。 */
@Component({
  selector: 'app-top-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.scss',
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

  readonly profile = input.required<Profile>();
  readonly projects = input.required<readonly Project[]>();

  // 沒有作品時作品區塊整個不出現，連結也一起拿掉，導覽才不會指向不存在的區塊。
  protected readonly links = computed<readonly SectionLinkView[]>(() =>
    TopBar.SECTION_LINKS.filter(
      (link) => link.id !== SectionId.Projects || this.projects().length > 0,
    ).map((link) => ({ ...link, href: `#${link.id}` })),
  );
}
