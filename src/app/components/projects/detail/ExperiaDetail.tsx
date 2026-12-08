// import Skills from "@/app/projects/[slug]/components/Skills"

import { ProjectDetailProps } from "../types/project"
import Skills from "../ui/Skills"
import TroubleshootingItem from "../ui/TroubleshootingItem"

export default function ExperiaDetail({ skills }: ProjectDetailProps) {
  return (
    <article>
      {/* Overview */}
      <section className="border-b border-zinc-200 pb-12">
        <p>
          사용자가 다양한 지역 체험 활동을 탐색하고 예약할 수 있으며, 호스트는 체험 상품을 등록하고
          관리할 수 있는 체험 예약 플랫폼입니다.
        </p>

        <div className="mt-4">
          <Skills skills={skills} />
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-zinc-200 py-12">
        <h2 className="text-2xl font-bold">주요 기능</h2>

        <ul className="mt-6 flex flex-col gap-3">
          <li>메인 페이지 인기 체험 영역 UI 및 데이터 조회 기능 구현</li>
          <li>SSR/CSR 기반 데이터 페칭 구조 설계 및 적용</li>
          <li>Debounce 기반 검색 기능 구현</li>
          <li>TanStack Query와 Intersection Observer를 활용한 무한 스크롤 구현</li>
          <li>React Hook Form + Zod 기반 회원가입 및 입력 검증 기능 구현</li>
          <li>회원가입 후 자동 로그인 UX 구현</li>
        </ul>
      </section>

      {/* Troubleshooting */}
      <section className="py-12">
        <h2 className="text-2xl font-bold">트러블슈팅</h2>

        <TroubleshootingItem
          title="SSR/CSR 기반 초기 로딩 최적화 및 데이터 페칭 구조 개선"
          problem="인기 체험 영역은 사용자가 메인 페이지 진입 후 가장 먼저 확인하는 콘텐츠였지만, 초기 SSR 데이터와 CSR 무한 스크롤이 연결되는 과정에서 이미 불러온 데이터가 다시 요청되는 문제가 발생했습니다."
          solution="초기 페이지 진입 시 SSR로 인기 체험 데이터를 미리 가져오고, 해당 데이터를 TanStack Query의 초기 데이터로 연결했습니다. 이후 사용자가 추가 콘텐츠를 탐색할 때만 커서 기반 CSR 요청이 발생하도록 무한 스크롤 구조를 구성했습니다."
          result="초기 콘텐츠를 빠르게 노출하면서 이미 불러온 데이터를 중복 요청하는 문제를 개선하고, 필요한 시점에 추가 데이터를 가져오는 구조를 구현했습니다."
        />

        <TroubleshootingItem
          title="Debounce를 활용한 검색 요청 최적화"
          problem="사용자가 검색어를 입력할 때마다 API 요청이 발생하여 불필요한 네트워크 요청이 증가하는 문제가 있었습니다."
          solution="Debounce를 적용하여 사용자의 입력이 일정 시간 동안 멈춘 경우에만 검색 API를 요청하도록 개선했습니다."
          result="연속적인 입력마다 발생하던 불필요한 API 요청을 줄이고 보다 효율적인 검색 요청 흐름을 구현했습니다."
        />

        <TroubleshootingItem
          title="React Hook Form 기반 입력 관리 및 인증 UX 개선"
          problem="회원가입 기능 구현 과정에서 useState로 입력값을 개별 관리하고 검증 로직이 여러 곳에 분산되어 코드 복잡도가 증가했습니다."
          solution="React Hook Form과 Zod를 도입하여 폼 상태와 검증 로직을 일원화했습니다. 또한 회원가입 성공 시 자동 로그인 기능을 구현했습니다."
          result="폼 상태와 검증 로직을 일관되게 관리할 수 있는 구조를 구축했으며, 회원가입 이후 즉시 서비스를 이용할 수 있도록 인증 UX를 개선했습니다."
        />
      </section>

      {/* 배운 점 */}
      <section>
        <h2 className="text-2xl font-bold">배운 점</h2>

        <ul className="mt-6 flex flex-col gap-3">
          <li>SSR과 CSR을 적절히 조합하여 초기 로딩 성능 및 SEO 개선</li>
          <li>Debounce 적용을 통해 불필요한 API 요청 감소</li>
          <li>TanStack Query 기반 무한 스크롤 구현으로 탐색 경험 개선</li>
          <li>React Hook Form과 Zod를 활용한 입력 검증 구조 구축</li>
          <li>렌더링 전략 논의 및 담당 영역에 최적화 구조 적용</li>
        </ul>
      </section>
    </article>
  )
}
