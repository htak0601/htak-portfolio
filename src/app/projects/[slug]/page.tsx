import { projects } from "@/app/components/projects/data/projects"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params
  const project = projects[slug as keyof typeof projects]

  if (!project) notFound()

  const Detail = project.detail

  return (
    <main className="mx-auto max-w-6xl px-6 py-6 md:px-8 md:py-8">
      <div className="mb-6">
        <Link
          href="/#projects"
          className="inline-flex rounded-3xl border border-zinc-300 px-4 py-2 text-sm text-zinc-500 transition hover:text-zinc-900"
        >
          ← 프로젝트 목록으로
        </Link>
      </div>

      <section>
        <Image
          src={project.thumbnail}
          alt={`${project.title} 프로젝트 썸네일`}
          width={1600}
          height={900}
          className="w-full rounded-2xl"
        />

        <h1 className="mt-8 text-4xl font-bold md:text-5xl">{project.title}</h1>
      </section>

      <Detail skills={project.skills} />
    </main>
  )
}
