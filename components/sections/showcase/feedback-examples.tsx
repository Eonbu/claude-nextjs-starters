"use client";

import { InboxIcon, InfoIcon, TriangleAlertIcon } from "lucide-react";
import { toast } from "sonner";

import { ExampleCard } from "@/components/sections/showcase/example-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

export function FeedbackExamples() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ExampleCard title="Sonner 토스트">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => toast.success("저장했습니다.")}
          >
            성공 알림
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.error("저장하지 못했습니다.")}
          >
            실패 알림
          </Button>
        </div>
      </ExampleCard>
      <ExampleCard title="Spinner, Skeleton">
        <Button disabled>
          <Spinner aria-label="처리 중" data-icon="inline-start" />
          처리 중
        </Button>
        <div className="flex w-full items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </ExampleCard>
      <ExampleCard title="Alert">
        <Alert>
          <InfoIcon />
          <AlertTitle>안내</AlertTitle>
          <AlertDescription>변경 사항은 자동으로 저장됩니다.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <TriangleAlertIcon />
          <AlertTitle>오류</AlertTitle>
          <AlertDescription>네트워크 연결을 확인해 주세요.</AlertDescription>
        </Alert>
      </ExampleCard>
      <ExampleCard title="Empty">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>받은 알림이 없습니다</EmptyTitle>
            <EmptyDescription>새 알림이 오면 여기에 표시됩니다.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </ExampleCard>
    </div>
  );
}
