import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SiteContent, SkillTier } from '../../content/content.model';

/** 畫面用的一層技能：分層代碼決定底色，名稱與項目直接顯示。 */
interface SkillTierView {
  readonly tier: SkillTier;
  readonly label: string;
  readonly items: readonly string[];
}

@Component({
  selector: 'app-skills-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills-section.html',
  styleUrl: './skills-section.scss',
})
export class SkillsSection {
  readonly skills = input.required<SiteContent['skills']>();

  // spec 指定的顯示順序（由深到廣）與每層的名稱；不依資料裡的鍵順序。
  private readonly TIER_ORDER: readonly { readonly tier: SkillTier; readonly label: string }[] = [
    { tier: SkillTier.Core, label: '主力' },
    { tier: SkillTier.Familiar, label: '熟悉' },
    { tier: SkillTier.DevOpsAndTools, label: 'DevOps 與工具' },
    { tier: SkillTier.Growing, label: '延伸中' },
  ];

  protected readonly tiers = computed<SkillTierView[]>(() =>
    this.TIER_ORDER.map(({ tier, label }) => ({ tier, label, items: this.skills()[tier] })),
  );
}
