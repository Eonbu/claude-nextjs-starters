import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ActionExamples } from "@/components/sections/showcase/action-examples";
import { DisplayExamples } from "@/components/sections/showcase/display-examples";
import { FeedbackExamples } from "@/components/sections/showcase/feedback-examples";
import { FormExamples } from "@/components/sections/showcase/form-examples";
import { NavigationExamples } from "@/components/sections/showcase/navigation-examples";
import { OverlayExamples } from "@/components/sections/showcase/overlay-examples";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "컴포넌트",
};

const categories = [
  { id: "actions", title: "액션", Examples: ActionExamples },
  { id: "forms", title: "입력", Examples: FormExamples },
  { id: "feedback", title: "피드백", Examples: FeedbackExamples },
  { id: "overlay", title: "오버레이", Examples: OverlayExamples },
  { id: "display", title: "데이터 표시", Examples: DisplayExamples },
  { id: "navigation", title: "탐색", Examples: NavigationExamples },
];

export default function ComponentsPage() {
  return (
    <>
      <Container className="pt-12">
        <PageHeader
          title="컴포넌트"
          description="스타터킷에 포함된 컴포넌트를 분류별로 확인합니다."
        />
        <nav aria-label="컴포넌트 분류" className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {category.title}
            </a>
          ))}
        </nav>
      </Container>
      {categories.map(({ id, title, Examples }) => (
        <Section key={id} id={id} title={title} className="border-b last:border-b-0">
          <Examples />
        </Section>
      ))}
    </>
  );
}
