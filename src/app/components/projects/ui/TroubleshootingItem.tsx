import type { ReactNode } from "react"

interface ProjectSubSectionProps {
  title: string
  problem: string
  solution: string
  result: string
  children?: ReactNode
}

export default function TroubleshootingItem({
  title,
  problem,
  solution,
  result,
  children,
}: ProjectSubSectionProps) {
  return (
    <article className="border-b border-zinc-200 py-10">
      <h3 className="text-xl font-semibold">{title}</h3>

      <div className="mt-6 flex flex-col gap-6">
        <div>
          <h4 className="font-semibold">문제</h4>
          <p className="mt-2 text-zinc-600">{problem}</p>
        </div>

        <div>
          <h4 className="font-semibold">해결</h4>
          <p className="mt-2 text-zinc-600">{solution}</p>
          {children}
        </div>

        <div>
          <h4 className="font-semibold">결과</h4>
          <p className="mt-2 text-zinc-600">{result}</p>
        </div>
      </div>
    </article>
  )
}
