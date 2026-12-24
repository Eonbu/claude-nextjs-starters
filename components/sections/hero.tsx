import Link from "next/link";
import { ArrowRightIcon, ExternalLinkIcon } from "lucide-react";

import { CopyButton } from "@/components/common/copy-button";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const installCommand = "npm install && npm run dev";

export function Hero() {
  return (
    <Section className="py-16 md:py-24">
      <div className="flex flex-col items-center gap-6 text-center break-keep">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          빠르게 시작하는 Next.js 스타터킷
        </h1>
        <p className="max-w-2xl text-lg text-balance text-muted-foreground">
          레이아웃, 다크 모드, 폼, 자주 쓰는 컴포넌트를 미리 갖췄습니다. 화면을
          조립하는 일부터 시작하세요.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/components" className={buttonVariants({ size: "lg" })}>
            컴포넌트 보기
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <a
            href={siteConfig.links.nextDocs}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Next.js 문서
            <ExternalLinkIcon data-icon="inline-end" />
          </a>
        </div>
        <div className="flex items-center gap-2 rounded-lg border bg-muted/50 py-2 pr-2 pl-4">
          <code className="font-mono text-sm">{installCommand}</code>
          <CopyButton text={installCommand} />
        </div>
      </div>
    </Section>
  );
}
