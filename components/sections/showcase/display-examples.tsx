import { ExampleCard } from "@/components/sections/showcase/example-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const members = [
  { name: "김하늘", role: "디자이너", status: "활성" },
  { name: "이바다", role: "개발자", status: "휴면" },
];

const questions = [
  {
    question: "컴포넌트를 더 추가하려면 어떻게 하나요?",
    answer: "npx shadcn@latest add <이름> 명령을 사용합니다.",
  },
  {
    question: "색상은 어디에서 바꾸나요?",
    answer: "app/globals.css의 CSS 변수를 수정합니다.",
  },
];

export function DisplayExamples() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ExampleCard title="Badge, Avatar, Separator">
        <div className="flex flex-wrap gap-2">
          <Badge>기본</Badge>
          <Badge variant="secondary">보조</Badge>
          <Badge variant="outline">외곽선</Badge>
          <Badge variant="destructive">오류</Badge>
        </div>
        <Separator />
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>하늘</AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <p className="font-medium">김하늘</p>
            <p className="text-muted-foreground">디자이너</p>
          </div>
        </div>
      </ExampleCard>
      <ExampleCard title="Table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>이름</TableHead>
              <TableHead>역할</TableHead>
              <TableHead>상태</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => (
              <TableRow key={member.name}>
                <TableCell>{member.name}</TableCell>
                <TableCell>{member.role}</TableCell>
                <TableCell>{member.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ExampleCard>
      <ExampleCard title="Accordion">
        <Accordion>
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ExampleCard>
    </div>
  );
}
