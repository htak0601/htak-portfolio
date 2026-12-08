import Image from "next/image"
import ProjectCard from "./ProjectCard"

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 bg-white md:px-5">
      <div className="mx-auto max-w-[1600px] py-28">
        {/* Title */}
        <header className="flex flex-col items-center">
          <Image src="/icons/ic_black_quote.svg" alt="" width={45} height={45} />

          <h2 className="mt-2 text-lg font-bold">PROJECTS</h2>
        </header>

        {/* Content */}
        <div className="mt-12 grid grid-cols-1 gap-20 md:mt-16 md:grid-cols-2 xl:grid-cols-3">
          <ProjectCard
            slug="trun"
            title="같이달림 Trun"
            category="팀 프로젝트"
            period="2025.12 ~ 2026.01"
            members="3인"
            skills={["React", "Next.js", "TypeScript", "TailwindCSS", "TanStack Query"]}
            image="/images/img_trun.webp"
            githubUrl="https://github.com/codeit-fesi12-4/trun"
            deployUrl="https://trun-project.vercel.app/"
          />

          <ProjectCard
            slug="experia"
            title="Experia"
            category="팀 프로젝트"
            period="2025.08 ~ 2025.09"
            members="5인"
            skills={["React", "Next.js", "TypeScript", "TailwindCSS", "TanStack Query", "Zod"]}
            image="/images/img_experia.webp"
            githubUrl="https://github.com/ExplorerTheArea/Experia"
          />

          <ProjectCard
            slug="portfolio"
            title="웹 포트폴리오"
            category="개인 프로젝트"
            period="2026.06 ~ 진행중"
            members="1인"
            skills={["Next.js", "TypeScript", "TailwindCSS"]}
            image="/images/img_portfolio.png"
            githubUrl="https://github.com/htak0601/htak-portfolio"
          />
        </div>
      </div>
    </section>
  )
}
