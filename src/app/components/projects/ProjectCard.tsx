import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import Skills from "./ui/Skills"

type ProjectCardProps = {
  slug: string
  title: string
  category: string
  period: string
  members: string
  skills: string[]
  image: string
  githubUrl?: string
  deployUrl?: string
}

export default function ProjectCard({
  slug,
  title,
  category,
  period,
  members,
  skills,
  image,
  githubUrl,
  deployUrl,
}: ProjectCardProps) {
  return (
    <article className="flex flex-col">
      {/* Thumbnail */}
      <Link
        href={`/projects/${slug}`}
        className="group relative block overflow-hidden md:rounded-xl"
      >
        <div className="relative aspect-square w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-all duration-300 group-hover:bg-black/50">
          <div className="text-center text-white">
            <p className="text-sm tracking-[0.25em] uppercase opacity-80">Project Overview</p>

            <span className="relative mt-3 inline-block pb-1 text-2xl font-semibold">
              View Details →
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-white transition-all duration-500 group-hover:w-full" />
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="mt-5">
        <div className="flex items-center justify-between px-5 md:px-0">
          <span className="text-sm font-semibold text-zinc-500">{category}</span>

          <div className="flex gap-3">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} GitHub`}
              >
                <FaGithub size={18} className="transition-opacity hover:opacity-60" />
              </a>
            )}

            {deployUrl && (
              <a
                href={deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} 배포 사이트`}
              >
                <ExternalLink size={18} className="transition-opacity hover:opacity-60" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-1 px-5 text-2xl font-bold md:px-0">{title}</h3>

        <div className="mt-5 border-t border-zinc-500 px-5 pt-5 md:px-0">
          <div className="flex flex-col gap-1">
            <div className="flex gap-2">
              <p className="text-sm font-semibold">제작 기간</p>
              <p className="text-sm text-zinc-500">{period}</p>
            </div>

            <div className="flex gap-2">
              <p className="text-sm font-semibold">제작 인원</p>
              <p className="text-sm text-zinc-500">{members}</p>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            <Skills skills={skills} />
          </div>
        </div>
      </div>
    </article>
  )
}
