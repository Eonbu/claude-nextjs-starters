import Link from "next/link";

import { ExampleCard } from "@/components/sections/showcase/example-card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function NavigationExamples() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ExampleCard title="Tabs">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">계정</TabsTrigger>
            <TabsTrigger value="security">보안</TabsTrigger>
          </TabsList>
          <TabsContent value="account">계정 정보를 관리합니다.</TabsContent>
          <TabsContent value="security">비밀번호를 변경합니다.</TabsContent>
        </Tabs>
      </ExampleCard>
      <ExampleCard title="Breadcrumb">
        <Breadcrumb aria-label="현재 위치">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>홈</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>컴포넌트</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </ExampleCard>
      <ExampleCard title="Pagination">
        <Pagination aria-label="페이지 이동">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#navigation"
                text="이전"
                aria-label="이전 페이지"
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#navigation" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#navigation">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#navigation"
                text="다음"
                aria-label="다음 페이지"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </ExampleCard>
    </div>
  );
}
