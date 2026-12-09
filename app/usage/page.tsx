import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | todo",
  description: "Todo 앱 사용법 안내",
}

const SECTIONS: { title: string; steps: string[] }[] = [
  {
    title: "할 일 추가",
    steps: [
      "맨 위 입력칸에 할 일을 적고 Enter를 누릅니다.",
      "앞뒤 공백만 있는 내용은 추가되지 않습니다.",
      "새 할 일을 추가하면 목록이 '전체' 보기로 돌아갑니다.",
    ],
  },
  {
    title: "완료 표시",
    steps: [
      "할 일 왼쪽의 체크박스를 누르면 완료로 표시됩니다.",
      "완료한 할 일은 흐리게, 가운데 줄이 그어져 보입니다.",
      "체크박스를 다시 누르면 진행중으로 돌아갑니다.",
    ],
  },
  {
    title: "수정",
    steps: [
      "할 일 글자를 더블클릭하면 수정 칸이 열립니다.",
      "Enter를 누르거나 다른 곳을 클릭하면 저장됩니다.",
      "Esc를 누르면 수정을 취소합니다. 내용을 모두 지우면 원래 글이 유지됩니다.",
    ],
  },
  {
    title: "삭제",
    steps: [
      "할 일 오른쪽의 휴지통 버튼을 누르면 그 할 일이 지워집니다.",
      "완료한 할 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타나, 완료한 것만 한 번에 지울 수 있습니다.",
    ],
  },
  {
    title: "필터",
    steps: [
      "'전체', '진행중', '완료' 탭으로 보고 싶은 할 일만 골라 볼 수 있습니다.",
    ],
  },
  {
    title: "저장",
    steps: [
      "할 일은 이 브라우저(localStorage)에 저장되어 새로고침해도 남아 있습니다.",
      "다른 브라우저나 다른 기기에서는 보이지 않습니다.",
    ],
  },
]

export default function UsagePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex items-baseline justify-between">
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
        <Link
          href="/"
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          ← Todo로 돌아가기
        </Link>
      </div>
      {SECTIONS.map(({ title, steps }) => (
        <section key={title} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-muted-foreground">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
