export type LinkItem = {
  /** 클릭 수를 저장하는 키입니다. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  description?: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시합니다. */
  photo?: string;
};

// TODO: 아래는 모두 더미 값입니다. 실제 프로필, 사진, 링크로 바꿔주세요.
export const profile: Profile = {
  name: "배준",
  bio: "Google Cloud BDR | AI 활용에 관심이 많아요",
  photo: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    description: "만들고 있는 프로젝트",
    url: "https://github.com/",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "경력과 이력",
    url: "https://www.linkedin.com/",
  },
  {
    id: "blog",
    title: "Blog",
    description: "개발하며 배운 것들",
    url: "https://example.com/",
  },
];
