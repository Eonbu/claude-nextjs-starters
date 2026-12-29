"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { useMediaQuery } from "usehooks-ts";

import { MainNav } from "@/components/layout/main-nav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [previousPathname, setPreviousPathname] = useState(pathname);
  // Tailwind의 md 분기점(48rem = 768px)과 같은 기준입니다.
  const isDesktop = useMediaQuery("(min-width: 48rem)", {
    initializeWithValue: false,
  });

  // 화면이 넓어지면 열려 있는 메뉴를 닫습니다.
  if (isDesktop && open) setOpen(false);

  // 뒤로가기처럼 링크를 누르지 않고 경로가 바뀌어도 메뉴를 닫습니다.
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="메뉴 열기"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>메뉴</SheetTitle>
          <SheetDescription className="sr-only">
            사이트의 주요 페이지로 이동합니다.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4">
          {/* 레이아웃은 페이지 이동 후에도 유지되므로 직접 닫아야 합니다. */}
          <MainNav orientation="vertical" onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
