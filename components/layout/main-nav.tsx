"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  pathname?: string;
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
};

// 경로 정보 없이도 그릴 수 있는 표시 전용 메뉴 (Suspense fallback으로도 사용)
export function NavLinks({
  pathname,
  orientation = "horizontal",
  onNavigate,
}: NavLinksProps) {
  return (
    <nav
      aria-label="주 메뉴"
      className={cn("flex gap-1", orientation === "vertical" && "flex-col")}
    >
      {siteConfig.navItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              isActive && "text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MainNav(props: Omit<NavLinksProps, "pathname">) {
  const pathname = usePathname();

  return <NavLinks pathname={pathname} {...props} />;
}
