import { Suspense } from "react";

import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Container } from "@/components/layout/container";
import { MainNav, NavLinks } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center justify-between">
        <div className="flex items-center gap-6">
          <Logo />
          <div className="hidden md:block">
            {/* 동적 라우트가 추가되면 usePathname이 지연될 수 있어 Suspense로 감쌉니다. */}
            <Suspense fallback={<NavLinks />}>
              <MainNav />
            </Suspense>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Suspense fallback={<div className="size-8 md:hidden" />}>
            <MobileNav />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}
