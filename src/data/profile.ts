import type { StaticImageData } from "next/image";
import profileImage from "@/정장합성1.jpg";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  /** import한 이미지, public/ 기준 경로(예: "/profile.jpg") 또는 next.config.ts에서 허용한 외부 URL. 없으면 이름 첫 글자를 표시합니다. */
  image?: string | StaticImageData;
};

export const profile: ProfileData = {
  name: "송치성",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: profileImage,
};

export const links: LinkItem[] = [
  { id: "github", title: "💻 깃허브", url: "https://github.com/Mental-box" },
  { id: "blog", title: "📝 블로그", url: "https://section.blog.naver.com/" },
  { id: "email", title: "📧 이메일", url: "mailto:scstar7029@gmail.com" },
];
