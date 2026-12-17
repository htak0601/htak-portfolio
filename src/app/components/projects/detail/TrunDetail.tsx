import Image from "next/image"

import Skills from "../ui/Skills"
import TroubleshootingItem from "../ui/TroubleshootingItem"
import type { ProjectDetailProps } from "../types/project"

const highlightClass = "font-semibold text-blue-600"
const emphasisClass = "font-semibold text-zinc-900"

export default function TrunDetail({ skills }: ProjectDetailProps) {
  return (
    <article className="border-b border-zinc-200 text-base last:border-b-0">
      {/* 프로젝트 소개 */}
      <div className="border-b border-zinc-200 pb-12">
        <p className="mt-3 leading-8 text-zinc-900">
          사용자가 러닝 모임을 탐색하고 참여할 수 있으며, 직접 모임을 개설하고 리뷰를 작성할 수 있는
          러닝 커뮤니티 플랫폼입니다.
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
          <li>마이페이지 전반 UI 및 기능 개발 담당</li>
          <li>참여 모임, 생성 모임, 작성 리뷰를 통합 관리할 수 있는 사용자 대시보드 개발</li>
          <li>프로필 수정 기능 구현 및 TanStack Query 기반 데이터 동기화 처리</li>
          <li>useInfiniteQuery와 Intersection Observer를 활용한 무한 스크롤 구현</li>
          <li>서버 상태 관리 및 캐싱 구조 설계</li>
        </ul>
      </section>

      {/* 트러블슈팅 */}
      <section className="pt-12 pb-6">
        <h2 className="text-3xl font-bold text-zinc-900">트러블슈팅</h2>

        <TroubleshootingItem
          title="React Query queryKey 설계를 통한 캐시 충돌 문제 개선"
          problem={
            <>
              마이페이지는 사용자별 데이터뿐만 아니라 탭, 정렬, 완료 여부, 리뷰 작성 여부 등 조회
              조건에 따라 서로 다른 결과를 반환하는 구조였습니다. 하지만
              <strong className={emphasisClass}>
                {" "}
                queryKey가 이러한 조건을 충분히 반영하지 않아
              </strong>
              서로 다른 조회 결과가 동일한 캐시에 저장되면서 데이터가 섞여 보이는 문제가
              발생했습니다.
            </>
          }
          solution={
            <>
              <strong className={highlightClass}>사용자 ID</strong>,
              <strong className={highlightClass}> 데이터 유형</strong>,
              <strong className={highlightClass}> 조회 조건</strong>을 모두 queryKey에 포함하도록
              구조를 재설계했습니다.
            </>
          }
          result={
            <>
              사용자와 조회 조건별로 캐시가 분리되어 서로 다른 조회 결과가 섞이는 문제를 해결하고
              <strong className={emphasisClass}> 데이터 일관성을 확보했습니다.</strong>
            </>
          }
        >
          <code className="block overflow-x-auto rounded-lg bg-zinc-100 p-4 text-sm">
            [&quot;mypage&quot;, domain, &quot;infinite&quot;, userId, params]
          </code>

          <div className="mt-6 flex flex-col gap-8">
            <figure>
              <Image
                src="/images/ts1_trun_before.png"
                alt="기존 queryKey 구조"
                width={1600}
                height={900}
                className="w-full rounded-xl"
              />
              <figcaption className="mt-2 text-center text-sm text-zinc-500">
                기존 queryKey 구조
              </figcaption>
            </figure>

            <figure>
              <Image
                src="/images/ts1_trun_after.png"
                alt="개선된 queryKey 구조"
                width={1600}
                height={900}
                className="w-full rounded-xl"
              />
              <figcaption className="mt-2 text-center text-sm text-zinc-500">
                개선된 queryKey 구조
              </figcaption>
            </figure>
          </div>
        </TroubleshootingItem>

        <TroubleshootingItem
          title="인증 구조 변경에 따른 마이페이지 데이터 조회 로직 대응"
          problem={
            <>
              팀 프로젝트 진행 중 인증 구조가 LocalStorage 기반에서 NextAuth, 이후 Auth BFF 기반으로
              변경되었습니다. 이에 따라 기존 인증 상태에 의존하던 마이페이지 데이터 조회 로직도
              <strong className={emphasisClass}>
                {" "}
                새로운 인증 구조에 맞게 재구성해야 했습니다.
              </strong>
            </>
          }
          solution={
            <>
              변경된 <strong className={highlightClass}>Auth BFF</strong> 기반 인증 흐름에 맞춰
              마이페이지 데이터 조회 로직을 수정했습니다. useSession 기반 인증 상태 확인 대신
              <strong className={highlightClass}> useUserProfileQuery</strong>를 통해 user.id를
              기준으로 데이터를 조회하도록 변경했습니다.
            </>
          }
          result={
            <>
              인증 구조 변경 이후에도 마이페이지 데이터 조회가 안정적으로 동작하도록 대응했으며,
              <strong className={emphasisClass}>
                {" "}
                인증 방식과 데이터 조회 흐름을 분리하여 유지보수하기 쉬운 구조로 개선했습니다.
              </strong>
            </>
          }
        >
          <Image
            src="/images/ts2_trun_bff.png"
            alt="Auth BFF 기반 인증 구조"
            width={1600}
            height={900}
            className="w-full rounded-xl"
          />
        </TroubleshootingItem>

        <TroubleshootingItem
          title="프로필 수정 후 서버 상태 동기화 개선"
          problem={
            <>
              프로필 수정 후 서버 데이터와 화면에 표시되는 정보가 즉시 동기화되지 않아
              <strong className={emphasisClass}>
                {" "}
                사용자가 변경 결과를 바로 확인하기 어려운 문제
              </strong>
              가 있었습니다.
            </>
          }
          solution={
            <>
              프로필 수정 mutation 성공 후
              <strong className={highlightClass}> invalidateQueries</strong>를 호출하여 기존 프로필
              캐시를 무효화하고 최신 사용자 정보를 자동으로 재조회하도록 개선했습니다.
            </>
          }
          result={
            <>
              프로필 수정 완료 후 별도의 새로고침 없이 변경된 정보가 즉시 반영되도록 개선하여
              <strong className={emphasisClass}>
                {" "}
                서버 상태와 UI 상태의 일관성을 유지했습니다.
              </strong>
            </>
          }
        />
      </section>

      {/* 배운 점 */}
      <section className="border-t border-zinc-200 pt-12">
        <h2 className="text-3xl font-bold text-zinc-900">배운 점</h2>

        <ul className="mt-6 flex flex-col gap-3 text-zinc-900">
          <li>
            <strong className={highlightClass}>Service Layer 분리</strong>를 통해 API 요청 로직과 UI
            로직을 분리하는 구조 설계의 중요성
          </li>
          <li>
            TanStack Query 기반 서버 상태 관리에서
            <strong className={highlightClass}> queryKey 설계와 캐시 전략</strong>의 중요성
          </li>
          <li>
            사용자별 데이터 조회 시 캐시 충돌 방지를 위한
            <strong className={emphasisClass}> 명확한 queryKey 구성</strong>
          </li>
          <li>
            useInfiniteQuery와 Intersection Observer를 활용한
            <strong className={highlightClass}> 효율적인 무한 스크롤</strong> 구현
          </li>
          <li>
            인증 구조 변경 시
            <strong className={emphasisClass}>
              {" "}
              데이터 조회 로직을 독립적으로 관리하는 구조의 필요성
            </strong>
          </li>
        </ul>
      </section>
    </article>
  )
}
