import { Profile } from './content.model';

/** 畫面上的聯絡連結；抬頭與聯絡區塊顯示同一組，網址格式只在這裡組一次。 */
export interface ProfileLinks {
  readonly emailHref: string;
  readonly githubHref: string;
  readonly githubLabel: string;
}

export function profileLinks(profile: Profile): ProfileLinks {
  return {
    emailHref: `mailto:${profile.email}`,
    githubHref: `https://github.com/${profile.githubUsername}`,
    githubLabel: `github.com/${profile.githubUsername}`,
  };
}
