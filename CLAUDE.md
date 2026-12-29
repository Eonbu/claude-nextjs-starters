# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령

Node.js `22.13` 이상의 22.x, `24.x`, 또는 `26` 이상이 필요합니다.

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint
npm run test     # Vitest 전체 실행
npx vitest run lib/validations/contact.test.ts   # 테스트 파일 하나
npx vitest run -t "이메일"                        # 이름으로 골라 실행
npx tsc --noEmit # 타입 검사
```

`LayoutProps` 같은 전역 라우트 타입은 `.next/`에 생성됩니다. 새로 받은 저장소에서는 `npx next typegen`(또는 build, dev)을 먼저 실행해야 타입 검사가 통과합니다.

## 코드 리뷰

코드 구현(기능 추가, 버그 수정, 리팩터링)을 마치면 완료를 보고하기 전에 `code-reviewer` 서브에이전트(`.claude/agents/code-reviewer.md`)를 실행합니다. 사용자가 따로 요청하지 않아도 실행합니다. 리뷰어는 읽기 전용이라 `git diff`를 볼 수 없으므로 변경 파일 목록과 변경 목적을 함께 전달합니다. 문서만 바꾼 경우에는 생략합니다.

## 구조

Next.js 16 App Router, Tailwind CSS 4, shadcn/ui로 만든 스타터킷입니다. 자세한 사용법은 `README.md`에 있습니다.

### 컴포넌트 계층

낮은 계층은 높은 계층을 가져오지 않습니다. 같은 계층끼리는 가져올 수 있습니다.

`components/ui`(shadcn 원본) → `components/common`(범용 조합) → `components/layout`(페이지 골격) → `components/sections`, `components/forms`(화면별 블록) → `app`(조립)

### 레이아웃과 전역 구성

- 라우트 그룹이 레이아웃을 결정합니다. `app/(site)`는 헤더와 푸터가 있고, `app/(centered)`는 한 가지 작업에 집중하는 중앙 정렬 화면입니다.
- 루트의 "본문 바로가기" 링크가 `#main-content`를 가리키므로, 새 레이아웃이나 전체 화면(`error`, `not-found` 등)의 `<main>`에는 이 `id`를 붙입니다.
- 전역 Provider(테마, 툴팁, 토스트)는 `components/providers/app-providers.tsx`에 모읍니다. 여기의 `scriptProps`는 next-themes의 React script 경고를 막는 코드이므로 지우지 않습니다.
- 사이트 이름, 설명, 메뉴, 외부 링크는 `config/site.ts`에서 관리합니다. 색상과 둥근 정도는 `app/globals.css`의 `:root`와 `.dark`에 있습니다.
- 폼 검증 규칙은 `lib/validations`의 zod 스키마로 두고 `zodResolver`로 연결합니다. 서버에서도 같은 스키마로 다시 검증합니다. 문의 폼은 데모라 실제로 전송하지 않습니다.

## 주의할 점

### `cacheComponents`가 켜져 있음 (`next.config.ts`)

- 서버 컴포넌트에서 `new Date()`나 요청 데이터를 읽으면 빌드가 실패할 수 있습니다. `"use cache"` 또는 `Suspense`를 사용합니다(`components/layout/site-footer.tsx` 참고).
- 방문한 화면은 DOM에 숨겨진 채 유지되어, 페이지를 이동해도 입력값과 열림 상태가 남을 수 있습니다. 메뉴처럼 닫혀야 하는 것은 직접 닫습니다.

### shadcn은 Base UI 기반 (`base-nova`)

- `asChild` 대신 `render` prop을 씁니다.
- 링크를 버튼처럼 보이게 할 때는 `<Link className={buttonVariants()}>`를 씁니다.
- `Select`에서 선택값의 라벨을 표시하려면 `items`를 지정합니다.
- `AlertDialogAction`은 눌러도 닫히지 않으므로 열림 상태를 직접 제어합니다.
- `dialog.tsx`, `sheet.tsx`의 "Close"는 "닫기"로 수정되어 있어 `shadcn add --overwrite`를 하면 되돌아갑니다. `pagination.tsx`의 `PaginationLink`도 `role="button"`이 붙지 않게 `<a>`로 고쳐 두었습니다. `Spinner`, `Pagination`, `Breadcrumb`의 영어 라벨은 사용하는 쪽에서 `aria-label`(Pagination은 `text`도)로 덮어씁니다.

### Hook과 유틸리티

- 범용 hook과 유틸리티는 직접 만들지 않고 검증된 라이브러리를 씁니다. hook은 `usehooks-ts`를 사용합니다.
- 서버와 클라이언트의 값이 다를 수 있는 hook에는 `initializeWithValue: false`를 지정합니다.
- `shadcn add sidebar`가 만드는 `hooks/use-mobile.ts`는 `useMediaQuery`로 바꾸고 삭제합니다.
- 클래스 병합은 `@/lib/utils`의 `cn`을 씁니다.

### 테스트

`*.test.ts`를 대상 옆에 두고, 입력 검증은 동등분할과 경계값분석으로 작성합니다. Vitest 설정 파일이 없어서 지금은 순수 함수와 스키마만 테스트할 수 있습니다. `@/` 경로를 쓰려면 설정 파일을, 컴포넌트를 테스트하려면 `jsdom`과 Testing Library를 추가해야 합니다.
