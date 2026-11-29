import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Profile } from '../../content/content.model';
import { profileLinks } from '../../content/profile-links';

/** 頁尾的聯絡區塊：和抬頭用同一份聯絡資料，只放 Email 與 GitHub。 */
@Component({
  selector: 'app-contact-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
})
export class ContactSection {
  readonly profile = input.required<Profile>();

  protected readonly links = computed(() => profileLinks(this.profile()));
}
