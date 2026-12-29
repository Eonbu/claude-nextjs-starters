import { z } from "zod";

export const contactCategories = [
  { value: "general", label: "일반 문의" },
  { value: "bug", label: "버그 신고" },
  { value: "feature", label: "기능 제안" },
] as const;

// 문의 폼 검증 규칙. 서버에서 받을 때도 같은 스키마를 재사용합니다.
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "이름은 2자 이상 입력해 주세요.")
    .max(30, "이름은 30자 이하로 입력해 주세요."),
  email: z
    .email("올바른 이메일 주소를 입력해 주세요.")
    .max(254, "이메일은 254자 이하로 입력해 주세요."),
  category: z.enum(
    contactCategories.map((category) => category.value),
    "문의 유형을 선택해 주세요.",
  ),
  message: z
    .string()
    .trim()
    .min(10, "내용은 10자 이상 입력해 주세요.")
    .max(500, "내용은 500자 이하로 입력해 주세요."),
  agree: z.boolean().refine((value) => value, "개인정보 수집에 동의해 주세요."),
});

export type ContactValues = z.infer<typeof contactSchema>;
