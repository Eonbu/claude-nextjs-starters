# Next Starter

Next.js 16(App Router), TypeScript, Tailwind CSS 4, shadcn/ui, lucide-react로 만든 웹 스타터킷입니다.
레이아웃, 다크 모드, 폼 검증, 자주 쓰는 컴포넌트를 갖추고 있습니다.

## 시작하기

Node.js `22.13` 이상의 22.x, `24.x`, 또는 `26` 이상이 필요합니다.

```bash
npm install
npm run dev     # http://localhost:3000
```

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` / `npm run start` | 프로덕션 빌드 / 실행 |
| `npm run lint` | ESLint |
| `npm run test` | 단위 테스트 (Vitest) |
| `npx tsc --noEmit` | 타입 검사 |

## 폴더 구조

```
app/
  layout.tsx          루트 레이아웃 (폰트, metadata, Provider)
  error.tsx           오류 화면
  not-found.tsx       404 화면
  (site)/             사이트형 레이아웃: 홈, /components
  (centered)/         중앙 정렬형 레이아웃: /contact
components/
  ui/                 shadcn 원본
  common/             로고, 테마 토글, 복사 버튼, 페이지 제목
  layout/             컨테이너, 섹션, 헤더, 메뉴, 푸터
  sections/           히어로, 기능 소개, 컴포넌트 예제
  forms/              문의 폼
  providers/          앱 전체 Provider
config/site.ts        사이트 이름, 설명, 메뉴, 링크
lib/validations/      zod 스키마와 테스트
```

## 컴포넌트 계층

아래 표의 컴포넌트는 **자신보다 낮은 번호의 계층을 가져다 쓸 수 있고, 높은 번호는 가져오지 않습니다.**
같은 계층끼리는 가져올 수 있습니다.

| 계층 | 폴더 | 넣을 것 |
|---|---|---|
| L1 | `components/ui` | shadcn 컴포넌트. 가급적 수정하지 않음 |
| L2 | `components/common` | 어느 화면에서나 쓰는 조합 |
| L3 | `components/layout` | 페이지의 골격 |
| L4 | `components/sections`, `components/forms` | 특정 화면의 블록 |
| L5 | `app` | 블록 조립 |

## 페이지 추가

1. 레이아웃을 고릅니다.
   - 헤더와 푸터가 필요하면 `app/(site)/about/page.tsx`
   - 로그인처럼 한 가지 작업만 하는 화면이면 `app/(centered)/login/page.tsx`
2. 메뉴에 보이게 하려면 `config/site.ts`의 `navItems`에 추가합니다.

```tsx
import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = { title: "소개" };

export default function AboutPage() {
  return (
    <Container className="py-12">
      <PageHeader title="소개" description="서비스를 소개합니다." />
    </Container>
  );
}
```

## 컴포넌트 추가

```bash
npx shadcn@latest add popover
```

이 프로젝트의 shadcn은 **Base UI** 기반(`base-nova`)이라 Radix 예제와 다른 점이 있습니다.

- `asChild` 대신 `render` prop을 씁니다: `<DialogTrigger render={<Button />}>열기</DialogTrigger>`
- 링크를 버튼처럼 보이게 할 때는 `<Link className={buttonVariants()}>`를 씁니다.
- `Select`는 선택값의 라벨을 표시하려면 `items`를 지정합니다.
- `AlertDialogAction`은 눌러도 창이 닫히지 않으므로 열림 상태를 직접 제어합니다.

`dialog.tsx`와 `sheet.tsx`의 "Close"는 "닫기"로 바꿔 두었습니다. `--overwrite`로 다시 받으면 되돌아갑니다.
`pagination.tsx`의 `PaginationLink`는 링크로 읽히도록 `<a>`에 `buttonVariants`를 적용하게 고쳤습니다. 이것도 `--overwrite`를 하면 되돌아갑니다.
`Spinner`, `Pagination`, `Breadcrumb`의 영어 라벨은 사용할 때 `aria-label`(Pagination은 `text`도)로 덮어씁니다.

## 사이트 정보와 테마

- 이름, 설명, 메뉴, 링크: `config/site.ts`
- 색상, 둥근 정도: `app/globals.css`의 `:root`(라이트)와 `.dark`(다크)

## 폼

검증 규칙은 `lib/validations`에 zod 스키마로 두고, `react-hook-form`의 `zodResolver`로 연결합니다.
`components/forms/contact-form.tsx`를 참고하세요. 문의 폼은 **데모라서 실제로 전송하지 않습니다.**
`onSubmit`에 Server Action이나 API 호출을 연결하고, 서버에서도 같은 스키마로 다시 검증해야 합니다.

## Hook과 유틸리티 규칙

범용 hook은 직접 만들지 않고 [usehooks-ts](https://usehooks-ts.com)를 씁니다.

| 필요 | hook |
|---|---|
| 화면 폭 감지 | `useMediaQuery` |
| 브라우저 저장 | `useLocalStorage` |
| 클립보드 복사 | `useCopyToClipboard` |
| 지연 실행 / 디바운스 | `useTimeout` / `useDebounceValue` |
| 클라이언트 판별 | `useIsClient` |

서버 렌더링 결과와 값이 달라질 수 있는 hook은 `initializeWithValue: false`를 지정합니다.

```tsx
const isDesktop = useMediaQuery("(min-width: 48rem)", { initializeWithValue: false });
const [draft, setDraft] = useLocalStorage("draft", "", { initializeWithValue: false });
```

shadcn `sidebar`를 추가하면 직접 구현한 `hooks/use-mobile.ts`가 함께 생깁니다.
`useMediaQuery`로 바꾸고 그 파일은 삭제하세요.

## 라이브러리

| 기능 | 라이브러리 |
|---|---|
| 컴포넌트 | shadcn/ui, Base UI |
| 아이콘 | lucide-react |
| 다크 모드 | next-themes |
| 토스트 | sonner |
| 폼과 검증 | react-hook-form, zod, @hookform/resolvers |
| hook | usehooks-ts |
| 클래스 병합 | cn (`@/lib/utils`) |
| 테스트 | vitest |

아래는 **필요해질 때** 설치하기를 권장합니다.

| 필요 | 라이브러리 |
|---|---|
| 날짜 처리 | date-fns |
| 데이터 테이블 | @tanstack/react-table |
| 클라이언트의 서버 상태 관리 | @tanstack/react-query |
| 배열·객체 유틸 | es-toolkit |

## 테스트

`*.test.ts` 파일을 대상 옆에 둡니다. 입력 검증은 **동등분할**(통과/실패 그룹의 대표값)과
**경계값분석**(최솟값·최댓값과 그 앞뒤)으로 작성합니다. 예: `lib/validations/contact.test.ts`

지금 설정은 순수 함수와 스키마용입니다. 컴포넌트를 테스트하려면 `jsdom`과 Testing Library를 추가하고,
`@/` 경로를 쓰려면 Vitest 설정 파일이 필요합니다.

## 알아둘 점

- **`cacheComponents`가 켜져 있습니다.** 서버 컴포넌트에서 `new Date()`, 요청 데이터 등을 읽으면 빌드가 실패할 수 있습니다.
  `"use cache"` 또는 `Suspense`를 사용하세요. (`components/layout/site-footer.tsx` 참고)
- **방문한 화면은 DOM에 숨겨진 채 유지됩니다.** 페이지를 이동해도 입력값과 열림 상태가 남을 수 있습니다.
  모바일 메뉴를 링크 클릭 시 직접 닫는 이유입니다.
- **`app-providers.tsx`의 `scriptProps`는 지우지 마세요.** 화면 전체가 클라이언트에서 다시 렌더링될 때
  나는 React의 script 태그 경고를 막습니다. ([next-themes #385](https://github.com/pacocoursey/next-themes/issues/385))
