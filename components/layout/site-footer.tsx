import { cacheLife } from "next/cache";

import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/site";

const footerLinks = [
  { label: "Next.js", href: siteConfig.links.nextDocs },
  { label: "shadcn/ui", href: siteConfig.links.shadcnDocs },
];

// cacheComponents 환경에서는 서버에서 현재 시간을 읽으려면 캐시해야 합니다.
async function CurrentYear() {
  "use cache";
  cacheLife("days");

  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer>
      <Separator />
      <Container className="flex flex-col items-center justify-between gap-2 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          © <CurrentYear /> {siteConfig.name}
        </p>
        <ul className="flex gap-4">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
