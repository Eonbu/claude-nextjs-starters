import { describe, expect, it } from "vitest";

import { contactSchema } from "./contact";

// 동등분할과 경계값분석으로 문의 폼의 검증 규칙을 확인합니다.
const validValues = {
  name: "홍길동",
  email: "user@example.com",
  category: "general",
  message: "열 글자가 넘는 문의 내용입니다.",
  agree: true,
};

// 한 필드만 바꿔서 통과 여부를 확인합니다.
function accepts(field: keyof typeof validValues, value: unknown) {
  return contactSchema.safeParse({ ...validValues, [field]: value }).success;
}

const text = (length: number) => "가".repeat(length);

describe("이름 (2~30자)", () => {
  it.each([2, 3, 29, 30])("%i자는 통과한다", (length) => {
    expect(accepts("name", text(length))).toBe(true);
  });

  it.each([0, 1, 31])("%i자는 실패한다", (length) => {
    expect(accepts("name", text(length))).toBe(false);
  });

  it.each([
    ["공백만 입력", "     "],
    ["앞뒤 공백을 빼면 1자", "  가  "],
  ])("%s하면 실패한다", (_, value) => {
    expect(accepts("name", value)).toBe(false);
  });
});

describe("문의 내용 (10~500자)", () => {
  it.each([10, 11, 499, 500])("%i자는 통과한다", (length) => {
    expect(accepts("message", text(length))).toBe(true);
  });

  it.each([0, 9, 501])("%i자는 실패한다", (length) => {
    expect(accepts("message", text(length))).toBe(false);
  });
});

describe("이메일", () => {
  it("올바른 형식은 통과한다", () => {
    expect(accepts("email", "user@example.com")).toBe(true);
  });

  it.each([
    "",
    "userexample.com",
    "user@",
    "@example.com",
    "user@example",
  ])("'%s'은(는) 실패한다", (value) => {
    expect(accepts("email", value)).toBe(false);
  });
});

describe("문의 유형", () => {
  it.each(["general", "bug", "feature"])("%s는 통과한다", (value) => {
    expect(accepts("category", value)).toBe(true);
  });

  it("목록에 없는 값은 실패한다", () => {
    expect(accepts("category", "other")).toBe(false);
  });
});

describe("개인정보 동의", () => {
  it("동의하면 통과한다", () => {
    expect(accepts("agree", true)).toBe(true);
  });

  it("동의하지 않으면 실패한다", () => {
    expect(accepts("agree", false)).toBe(false);
  });
});
