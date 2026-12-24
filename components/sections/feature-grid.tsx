import {
  BlocksIcon,
  PaintbrushIcon,
  ShapesIcon,
  ShieldCheckIcon,
  SunMoonIcon,
  ZapIcon,
} from "lucide-react";

import { Section } from "@/components/layout/section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    title: "App Router",
    description: "레이아웃과 서버 컴포넌트를 기본으로 사용합니다.",
    icon: ZapIcon,
  },
  {
    title: "TypeScript",
    description: "strict 모드로 타입 오류를 개발 중에 잡습니다.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Tailwind CSS",
    description: "디자인 토큰을 CSS 변수로 관리합니다.",
    icon: PaintbrushIcon,
  },
  {
    title: "shadcn/ui",
    description: "코드를 직접 소유하는 컴포넌트를 계층별로 정리했습니다.",
    icon: BlocksIcon,
  },
  {
    title: "lucide 아이콘",
    description: "일관된 모양의 아이콘을 필요한 것만 가져다 씁니다.",
    icon: ShapesIcon,
  },
  {
    title: "다크 모드",
    description: "라이트, 다크, 시스템 설정을 지원합니다.",
    icon: SunMoonIcon,
  },
];

export function FeatureGrid() {
  return (
    <Section title="포함된 구성" className="border-t">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <Card className="h-full break-keep">
              <CardHeader>
                <Icon className="mb-2 size-5" aria-hidden />
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
