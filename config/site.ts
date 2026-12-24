// 사이트 전역 설정: 이름, 설명, 메뉴를 이 파일에서 관리합니다.
export const siteConfig = {
  name: "Next Starter",
  description: "Next.js, TypeScript, Tailwind CSS, shadcn/ui로 만든 웹 스타터킷",
  navItems: [
    { label: "홈", href: "/" },
    { label: "컴포넌트", href: "/components" },
    { label: "문의", href: "/contact" },
  ],
  links: {
    nextDocs: "https://nextjs.org/docs",
    shadcnDocs: "https://ui.shadcn.com",
  },
} as const;
