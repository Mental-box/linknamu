export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시합니다. */
  image?: string;
};

export const profile: ProfileData = {
  name: "정상인",
  bio: "세계 최강 바이브코더",
};

// TODO: 예시 주소입니다. 실제 링크로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com/" },
  { id: "instagram", title: "Instagram", url: "https://www.instagram.com/" },
];
