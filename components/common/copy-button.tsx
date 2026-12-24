"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { toast } from "sonner";
import { useCopyToClipboard, useTimeout } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function CopyButton({ text }: { text: string }) {
  const [, copy] = useCopyToClipboard();
  const [copied, setCopied] = useState(false);

  // 2초 뒤에 복사 표시를 되돌립니다. delay가 null이면 타이머가 동작하지 않습니다.
  useTimeout(() => setCopied(false), copied ? 2000 : null);

  async function handleCopy() {
    if (await copy(text)) {
      setCopied(true);
      toast.success("클립보드에 복사했습니다.");
    } else {
      toast.error("복사하지 못했습니다. 직접 선택해 복사해 주세요.");
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="복사"
            onClick={handleCopy}
          />
        }
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </TooltipTrigger>
      <TooltipContent>복사</TooltipContent>
    </Tooltip>
  );
}
