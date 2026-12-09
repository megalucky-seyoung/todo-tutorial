# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

처음 저장소를 받은 뒤 아래 순서대로 따라 하면 개발 서버까지 띄울 수 있습니다.

### 1. 준비물

- [Git](https://git-scm.com/)
- [bun](https://bun.sh/) 1.3 이상 — 이 저장소는 잠금 파일로 `bun.lock`을 쓰므로 npm·yarn·pnpm 대신 bun으로 설치합니다.

bun이 없다면 먼저 설치합니다.

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash
```

```powershell
# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"
```

설치 후 터미널을 새로 열고 버전이 나오는지 확인합니다.

```bash
bun --version
```

### 2. 저장소 받기

```bash
git clone https://github.com/megalucky-seyoung/todo-tutorial.git
cd todo-tutorial
```

### 3. 의존성 설치

```bash
bun install
```

따로 만들어야 하는 환경 변수 파일(`.env`)은 없습니다.

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `Local:  http://localhost:3000` 줄이 보이면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. 서버를 멈출 때는 터미널에서 `Ctrl + C` 를 누릅니다.

#### 3000번 포트가 이미 쓰이고 있다면

다른 개발 서버(예: 같은 저장소의 다른 폴더나 Git worktree)가 3000번을 쓰고 있으면 Next.js가 빈 포트(3001 등)를 자동으로 골라 터미널에 알려 줍니다. 포트를 직접 정하고 싶다면 `--port` 를 붙입니다.

```bash
bun dev --port 3005
```

그러면 [http://localhost:3005](http://localhost:3005) 에서 열립니다. `--port` 로 정한 포트가 이미 쓰이고 있으면 자동으로 바꾸지 않고 `EADDRINUSE` 오류로 멈추니, 그때는 다른 번호로 다시 실행하세요.

### 5. 제대로 되는지 확인

```bash
bun run lint       # ESLint
bun run typecheck  # 타입 검사 (tsc --noEmit)
bun run test       # Vitest 테스트 한 번 실행
```

세 명령 모두 오류 없이 끝나면 준비가 끝난 것입니다.

> `bun test` 가 아니라 `bun run test` 로 실행하세요. `bun test` 는 package.json의 스크립트가 아니라 bun 자체 테스트 러너를 실행합니다.

## 자주 쓰는 스크립트

```bash
bun dev                 # 개발 서버 (기본 3000번 포트)
bun run build           # 프로덕션 빌드
bun run start           # 빌드 결과 실행 (먼저 build 필요, 포트 변경은 --port 3005)
bun run lint            # ESLint
bun run typecheck       # tsc --noEmit
bun run test            # Vitest 한 번 실행
bun run test:watch      # Vitest 감시 모드
bun run format          # Prettier 포맷팅
```

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
