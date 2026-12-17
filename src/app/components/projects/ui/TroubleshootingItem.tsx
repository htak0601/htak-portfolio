import type { ReactNode } from "react"

type TroubleshootingItemProps = {
  title: string
  problem: ReactNode
  solution: ReactNode
  result: ReactNode
  children?: ReactNode
}

export default function TroubleshootingItem({
  title,
  problem,
  solution,
  result,
  children,
}: TroubleshootingItemProps) {
  return (
    <article className="border-b border-zinc-200 py-6 text-base last:border-b-0">
      <div className="mb-2">
        <p className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">
          Troubleshooting
        </p>
        <h3 className="text-2xl leading-relaxed font-bold">{title}</h3>
      </div>

      {/* 문제 */}
      <section>
        <p className="leading-8 text-zinc-600">{problem}</p>
      </section>

      {/* 해결 */}
      <section className="mt-7">
        <h4 className="text-lg font-bold text-zinc-800">[ 해결 ]</h4>
        <p className="mt-2 text-base leading-8 text-zinc-600">{solution}</p>
      </section>

      {/* 이미지 */}
      {children && <section className="mt-5">{children}</section>}

      {/* 결과 */}
      <section className="mt-7">
        <h4 className="text-lg font-bold text-zinc-800">[ 결과 ]</h4>
        <p className="mt-2 text-base leading-8 text-zinc-600">{result}</p>
      </section>
    </article>
  )
}
