"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  contactCategories,
  contactSchema,
  type ContactValues,
} from "@/lib/validations/contact";

export function ContactForm() {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      category: "general",
      message: "",
      agree: false,
    },
  });

  function onSubmit(values: ContactValues) {
    // 실제 전송은 여기에 Server Action 또는 API 호출을 연결합니다.
    // 서버에서도 contactSchema로 반드시 다시 검증하세요.
    toast.success("입력값 검증을 통과했습니다.", {
      description: `${values.name}님, 데모 화면이라 실제로 전송되지는 않습니다.`,
    });
    form.reset();
  }

  return (
    // noValidate: 브라우저 기본 검증 대신 zod의 오류 메시지를 보여줍니다.
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-name">이름</FieldLabel>
              <Input
                {...field}
                id="contact-name"
                aria-describedby={
                  fieldState.invalid ? "contact-name-error" : undefined
                }
                autoComplete="name"
                aria-invalid={fieldState.invalid}
              />
              <FieldError
                id="contact-name-error"
                errors={[fieldState.error]}
              />
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-email">이메일</FieldLabel>
              <Input
                {...field}
                id="contact-email"
                aria-describedby={
                  fieldState.invalid ? "contact-email-error" : undefined
                }
                type="email"
                autoComplete="email"
                aria-invalid={fieldState.invalid}
              />
              <FieldError
                id="contact-email-error"
                errors={[fieldState.error]}
              />
            </Field>
          )}
        />
        <Controller
          name="category"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-category">문의 유형</FieldLabel>
              <Select
                items={contactCategories}
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  ref={field.ref}
                  id="contact-category"
                  aria-describedby={
                    fieldState.invalid ? "contact-category-error" : undefined
                  }
                  className="w-full"
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {contactCategories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError
                id="contact-category-error"
                errors={[fieldState.error]}
              />
            </Field>
          )}
        />
        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-message">문의 내용</FieldLabel>
              <Textarea
                {...field}
                id="contact-message"
                aria-describedby={
                  fieldState.invalid
                    ? "contact-message-description contact-message-error"
                    : "contact-message-description"
                }
                rows={5}
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription id="contact-message-description">
                10자 이상 500자 이하
              </FieldDescription>
              <FieldError
                id="contact-message-error"
                errors={[fieldState.error]}
              />
            </Field>
          )}
        />
        <Controller
          name="agree"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
              <Checkbox
                inputRef={field.ref}
                id="contact-agree"
                aria-describedby={
                  fieldState.invalid
                    ? "contact-agree-description contact-agree-error"
                    : "contact-agree-description"
                }
                name={field.name}
                checked={field.value}
                onCheckedChange={field.onChange}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
              />
              <FieldContent>
                <FieldLabel htmlFor="contact-agree">
                  개인정보 수집에 동의합니다.
                </FieldLabel>
                <FieldDescription id="contact-agree-description">
                  데모 화면이라 입력한 정보는 저장되지 않습니다.
                </FieldDescription>
                <FieldError
                  id="contact-agree-error"
                  errors={[fieldState.error]}
                />
              </FieldContent>
            </Field>
          )}
        />
        <Button type="submit" size="lg">
          보내기
        </Button>
      </FieldGroup>
    </form>
  );
}
