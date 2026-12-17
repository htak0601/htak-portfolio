import Image from "next/image"
import ProjectCard from "./ProjectCard"
import { projects } from "@/app/components/projects/data/projects"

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
        <div className="mt-12 grid grid-cols-1 gap-14 px-5 md:mt-16 md:grid-cols-2 md:px-0 xl:grid-cols-3">
          {Object.entries(projects).map(([slug, project]) => (
            <ProjectCard
              key={slug}
              slug={slug}
              title={project.title}
              category={project.category}
              period={project.period}
              members={project.members}
              skills={project.skills}
              image={project.image}
              githubUrl={project.githubUrl}
              deployUrl={project.deployUrl}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
