"use client";

import { PlusIcon, SettingsIcon, Trash2Icon } from "lucide-react";

import { CopyButton } from "@/components/common/copy-button";
import { ExampleCard } from "@/components/sections/showcase/example-card";
import { Button } from "@/components/ui/button";

export function ActionExamples() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ExampleCard title="Button 종류">
        <div className="flex flex-wrap gap-2">
          <Button>기본</Button>
          <Button variant="secondary">보조</Button>
          <Button variant="outline">외곽선</Button>
          <Button variant="ghost">고스트</Button>
          <Button variant="destructive">삭제</Button>
          <Button variant="link">링크</Button>
          <Button disabled>비활성</Button>
        </div>
      </ExampleCard>
      <ExampleCard title="Button 크기와 아이콘">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="xs">아주 작게</Button>
          <Button size="sm">작게</Button>
          <Button>보통</Button>
          <Button size="lg">크게</Button>
          <Button>
            <PlusIcon data-icon="inline-start" />
            추가
          </Button>
          <Button variant="outline" size="icon" aria-label="설정">
            <SettingsIcon />
          </Button>
          <Button variant="destructive" size="icon" aria-label="삭제">
            <Trash2Icon />
          </Button>
        </div>
      </ExampleCard>
      <ExampleCard title="CopyButton">
        <div className="flex items-center gap-2">
          <code className="font-mono text-sm">npx shadcn@latest add</code>
          <CopyButton text="npx shadcn@latest add" />
        </div>
      </ExampleCard>
    </div>
  );
}
