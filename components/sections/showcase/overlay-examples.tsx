"use client";

import { useState } from "react";
import { toast } from "sonner";

import { ExampleCard } from "@/components/sections/showcase/example-card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function OverlayExamples() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  // AlertDialogAction은 자동으로 닫히지 않으므로 직접 닫습니다.
  function handleDelete() {
    setConfirmOpen(false);
    toast.success("삭제했습니다.");
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ExampleCard title="Dialog, AlertDialog">
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              대화상자 열기
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>대화상자</DialogTitle>
                <DialogDescription>
                  추가 정보를 보여주거나 입력을 받을 때 씁니다.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton />
            </DialogContent>
          </Dialog>
          <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              삭제 확인창
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>정말 삭제할까요?</AlertDialogTitle>
                <AlertDialogDescription>
                  삭제한 항목은 되돌릴 수 없습니다.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>취소</AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={handleDelete}>
                  삭제
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </ExampleCard>
      <ExampleCard title="Sheet, DropdownMenu, Tooltip">
        <div className="flex flex-wrap gap-2">
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>
              패널 열기
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>사이드 패널</SheetTitle>
                <SheetDescription>
                  필터나 상세 정보를 담을 때 씁니다.
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              메뉴 열기
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40">
              <DropdownMenuGroup>
                <DropdownMenuLabel>내 계정</DropdownMenuLabel>
                <DropdownMenuItem>프로필</DropdownMenuItem>
                <DropdownMenuItem>설정</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" />}>
              도움말
            </TooltipTrigger>
            <TooltipContent>마우스를 올리면 설명이 나타납니다.</TooltipContent>
          </Tooltip>
        </div>
      </ExampleCard>
    </div>
  );
}
