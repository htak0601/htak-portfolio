import { projects } from "@/app/components/projects/data/projects"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa"

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params
  const project = projects[slug]

  if (!project) notFound()

  const Detail = project.detail

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 md:py-16 lg:px-0">
      {/* 프로젝트 목록으로 */}
      <Link
        href="/#projects"
        className="group inline-flex rounded-full border border-zinc-200 px-6 py-4 text-sm transition-colors hover:border-zinc-900 hover:bg-zinc-900"
      >
        <span className="text-zinc-500 transition-colors group-hover:text-white">
          ← 프로젝트 목록으로
        </span>
      </Link>

      {/* 프로젝트 타이틀 */}
      <header className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold md:text-5xl">{project.title}</h1>
          </div>

          {/* 프로젝트 링크 */}
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub 보러가기`}
                className="group flex items-center justify-center gap-2 rounded-full border border-zinc-200 px-3 py-3 text-sm text-zinc-600 transition-colors hover:border-zinc-900 hover:bg-zinc-900 md:py-2"
              >
                <FaGithub size={20} className="transition-colors group-hover:text-white" />
                <span className="hidden group-hover:text-white md:inline">GitHub 보러가기</span>
              </a>
            )}

            {project.deployUrl && (
              <a
                href={project.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} 배포 사이트`}
                className="group flex items-center justify-center gap-2 rounded-full border border-zinc-200 px-3 py-3 text-sm text-zinc-600 transition-colors hover:border-zinc-900 hover:bg-zinc-900 md:py-2"
              >
                <ExternalLink size={18} className="transition-colors group-hover:text-white" />
                <span className="hidden group-hover:text-white md:inline">배포 사이트</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <Detail skills={project.skills} />
    </main>
  )
}
