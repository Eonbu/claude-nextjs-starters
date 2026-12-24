import { cn } from "@/lib/utils";

// 본문의 최대 폭과 좌우 여백을 통일합니다.
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}
      {...props}
    />
  );
}
