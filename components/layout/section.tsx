import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type SectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: string;
  description?: string;
};

export function Section({
  title,
  description,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    // scroll-mt: 앵커로 이동할 때 고정 헤더에 가려지지 않게 합니다.
    <section className={cn("scroll-mt-14 py-12 md:py-16", className)} {...props}>
      <Container>
        {(title || description) && (
          <div className="mb-8 space-y-2">
            {title && (
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            )}
            {description && (
              <p className="text-muted-foreground">{description}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
