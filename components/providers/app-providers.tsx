"use client";

import { ThemeProvider } from "next-themes";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

// React 19는 클라이언트에서 렌더링하는 <script>에 콘솔 경고를 냅니다.
// 서버에서는 실행되는 스크립트로, 클라이언트에서는 데이터 블록으로 렌더링해 경고를 피합니다.
// next-themes 이슈: https://github.com/pacocoursey/next-themes/issues/385
const scriptProps =
  typeof window === "undefined"
    ? undefined
    : ({ type: "application/json" } as const);

// 앱 전체에 필요한 Provider를 한 곳에 모읍니다.
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      <TooltipProvider>{children}</TooltipProvider>
      <Toaster />
    </ThemeProvider>
  );
}
