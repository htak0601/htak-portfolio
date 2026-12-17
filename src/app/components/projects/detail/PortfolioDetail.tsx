import Skills from "../ui/Skills"
import TroubleshootingItem from "../ui/TroubleshootingItem"
import type { ProjectDetailProps } from "../types/project"

const highlightClass = "font-semibold text-blue-600"
const emphasisClass = "font-semibold text-zinc-900"

export default function PortfolioDetail({ skills }: ProjectDetailProps) {
  return (
    <article className="border-b border-zinc-200 text-base last:border-b-0">
      {/* 프로젝트 소개 */}
      <div className="border-b border-zinc-200 pb-12">
        <p className="mt-3 leading-8 text-zinc-900">
          디자인에서 개발로 전환하는 과정에서 쌓아온 경험과 프론트엔드 프로젝트를 정리하기 위해
          제작한 개인 웹 포트폴리오입니다. Next.js 기반으로 프로젝트와 개발 경험을 소개하고, 반응형
          UI를 통해 다양한 화면 환경에서 콘텐츠를 확인할 수 있도록 구현했습니다.
        </p>

        {/* 사용 스킬 */}
        <div className="mt-3">
          <Skills skills={skills} />
        </div>
      </div>

      {/* 주요 기능 */}
      <section className="border-b border-zinc-200 py-12">
        <h2 className="text-3xl font-bold text-zinc-900">주요 기능</h2>

        <ul className="mt-6 flex flex-col gap-3 text-zinc-900">
          <li>주요 기능 내용 1</li>
          <li>주요 기능 내용 2</li>
          <li>주요 기능 내용 3</li>
        </ul>
      </section>

      {/* 트러블슈팅 */}
      <section className="pt-12 pb-6">
        <h2 className="text-3xl font-bold text-zinc-900">트러블슈팅</h2>

        <TroubleshootingItem
          title="트러블슈팅 제목 1"
          problem={
            <>
              문제 상황에 대한 내용을 작성할 영역입니다.
              <strong className={emphasisClass}> 문제의 핵심 원인</strong>을 강조할 수 있습니다.
            </>
          }
          solution={
            <>
              문제를 해결하기 위해 적용한
              <strong className={highlightClass}> 기술 및 해결 방법</strong>을 작성할 영역입니다.
            </>
          }
          result={
            <>
              해결 이후 개선된
              <strong className={emphasisClass}> 결과 및 변화</strong>를 작성할 영역입니다.
            </>
          }
        >
          <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-400">
            이미지 영역 1
          </div>
        </TroubleshootingItem>

        <TroubleshootingItem
          title="트러블슈팅 제목 2"
          problem={
            <>
              문제 상황에 대한 내용을 작성할 영역입니다.
              <strong className={emphasisClass}> 문제의 핵심 원인</strong>을 강조할 수 있습니다.
            </>
          }
          solution={
            <>
              문제를 해결하기 위해 적용한
              <strong className={highlightClass}> 기술 및 해결 방법</strong>을 작성할 영역입니다.
            </>
          }
          result={
            <>
              해결 이후 개선된
              <strong className={emphasisClass}> 결과 및 변화</strong>를 작성할 영역입니다.
            </>
          }
        >
          <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-400">
            이미지 영역 2
          </div>
        </TroubleshootingItem>
      </section>

      {/* 배운 점 */}
      <section className="border-t border-zinc-200 pt-12">
        <h2 className="text-3xl font-bold text-zinc-900">배운 점</h2>

        <ul className="mt-6 flex flex-col gap-3 text-zinc-900">
          <li>프로젝트를 통해 배운 내용 1</li>
          <li>프로젝트를 통해 배운 내용 2</li>
          <li>프로젝트를 통해 배운 내용 3</li>
        </ul>
      </section>
    </article>
  )
}
