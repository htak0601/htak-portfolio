import { ProjectDetailProps } from "../types/project"
import Skills from "../ui/Skills"

export default function PortfolioDetail({ skills }: ProjectDetailProps) {
  return (
    <article>
      {/* Overview */}
      <section className="border-b border-zinc-200 pb-12">
        <p>
          디자인에서 개발로 전환하는 과정에서 쌓아온 경험과 프론트엔드 프로젝트를 정리하기 위해
          제작한 개인 웹 포트폴리오입니다.
        </p>

        <div className="mt-4">
          <Skills skills={skills} />
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-zinc-200 py-12">
        <h2 className="text-2xl font-bold">주요 기능</h2>

        <ul className="mt-6 flex flex-col gap-3">
          <li>프로젝트 및 프론트엔드 개발 경험을 중심으로 한 포트폴리오 구성</li>
          <li>반응형 레이아웃 구현</li>
          <li>프로젝트 상세 페이지 구성</li>
          <li>인터랙션과 애니메이션을 활용한 사용자 경험 개선</li>
        </ul>
      </section>

      {/* Troubleshooting */}
      <section className="border-b border-zinc-200 py-12">
        <h2 className="text-2xl font-bold">Troubleshooting</h2>

        <article className="mt-10">
          <h3 className="text-xl font-semibold">폴더 구조 개선</h3>

          <div className="mt-6 flex flex-col gap-6">
            <div>
              <h4 className="font-semibold">Problem</h4>
              <p className="mt-2 text-zinc-600">
                프로젝트가 확장되면서 컴포넌트와 관련 파일이 한 곳에 모여 유지보수가 어려워지는
                문제가 있었습니다.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Solution</h4>
              <p className="mt-2 text-zinc-600">
                페이지와 컴포넌트의 역할을 기준으로 폴더 구조를 재정리하고, 프로젝트 상세 콘텐츠를
                각 프로젝트 컴포넌트에서 관리하도록 구조를 개선했습니다.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Result</h4>
              <p className="mt-2 text-zinc-600">
                관련 코드의 위치를 직관적으로 파악할 수 있도록 개선하고, 프로젝트별 콘텐츠를
                독립적으로 관리할 수 있는 구조를 구축했습니다.
              </p>
            </div>
          </div>
        </article>

        <article className="mt-16">
          <h3 className="text-xl font-semibold">트러블슈팅 2</h3>

          <div className="mt-6 flex flex-col gap-6">
            <div>
              <h4 className="font-semibold">Problem</h4>
              <p className="mt-2 text-zinc-600">문제 상황을 작성해주세요.</p>
            </div>

            <div>
              <h4 className="font-semibold">Solution</h4>
              <p className="mt-2 text-zinc-600">해결 과정을 작성해주세요.</p>
            </div>

            <div>
              <h4 className="font-semibold">Result</h4>
              <p className="mt-2 text-zinc-600">개선 결과를 작성해주세요.</p>
            </div>
          </div>
        </article>
      </section>

      {/* 배운점 */}
      <section>
        <h2 className="text-2xl font-bold">배운 점</h2>

        <ul className="mt-6 flex flex-col gap-3">
          <li>컴포넌트와 콘텐츠를 역할에 따라 분리하는 구조 설계 경험</li>
          <li>Next.js 기반 포트폴리오 페이지 구성 경험</li>
          <li>반응형 UI와 인터랙션 구현 경험</li>
          <li>사용자 경험을 고려한 UI 구조 개선</li>
          <li>유지보수성을 고려한 프론트엔드 구조 설계</li>
        </ul>
      </section>
    </article>
  )
}
