import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Container } from "@/components/layout/container";

// 중앙 정렬형 레이아웃: 문의, 로그인처럼 한 가지 작업에 집중하는 화면
export default function CenteredLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col">
      <header>
        <Container className="flex h-14 items-center justify-between">
          <Logo />
          <ThemeToggle />
        </Container>
      </header>
      <main
        id="main-content"
        className="flex flex-1 items-center justify-center px-4 py-8"
      >
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
