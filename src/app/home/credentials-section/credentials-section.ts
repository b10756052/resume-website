import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Certification, Education } from '../../content/content.model';

/** 畫面用的證照：取得與到期、存根代號已組成顯示文字。 */
interface CertificationView extends Certification {
  readonly detailLabel: string;
  readonly stubLabel: string;
}

/** 畫面用的學歷：年份已組成顯示文字。 */
interface EducationView extends Education {
  readonly periodLabel: string;
}

@Component({
  selector: 'app-credentials-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './credentials-section.html',
  styleUrl: './credentials-section.scss',
})
export class CredentialsSection {
  readonly certifications = input.required<readonly Certification[]>();
  readonly education = input.required<readonly Education[]>();

  protected readonly certificationViews = computed<CertificationView[]>(() =>
    this.certifications().map((certification) => ({
      ...certification,
      detailLabel: `${certification.examCode}・${certification.earnedMonth} 取得，${certification.expiresMonth} 到期`,
      // 存根依 DESIGN.md 寫成「AI 102」：用空白分隔，窄存根才會整齊地上下兩行，不在連字號後斷開。
      stubLabel: certification.examCode.replace('-', ' '),
    })),
  );

  protected readonly educationViews = computed<EducationView[]>(() =>
    this.education().map((education) => ({
      ...education,
      periodLabel: `${education.startYear}–${education.endYear}`,
    })),
  );
}
