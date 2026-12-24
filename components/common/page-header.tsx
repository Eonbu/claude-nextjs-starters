type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: React.ReactNode;
};

// 페이지 상단의 제목 영역. 폭과 여백은 사용하는 쪽에서 Container로 정합니다.
export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}
