import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "문의",
};

export default function ContactPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="text-xl">문의하기</h1>
        </CardTitle>
        <CardDescription>
          궁금한 점이나 제안할 내용을 남겨 주세요.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ContactForm />
      </CardContent>
    </Card>
  );
}
