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
        className="group relative block overflow-hidden rounded-t-3xl"
      >
        <div className="relative aspect-[3/2] w-full bg-zinc-100">
          <Image
            src={image}
            alt={title}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-125"
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-black/50 transition-all duration-300 group-hover:bg-black/60">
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
      <div className="flex flex-col pt-3">
        {/* Category & Links */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-500">{category}</span>

          <div className="flex items-center gap-3">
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

        {/* Title */}
        <h3 className="pb-3 text-2xl font-bold">{title}</h3>

        {/* Project Information */}
        <div className="flex flex-col gap-4 border-t border-black pt-4">
          <div className="flex flex-col gap-2">
            <div className="flex gap-3 text-sm">
              <span className="font-semibold">제작 기간</span>
              <span className="text-zinc-500">{period}</span>
            </div>

            <div className="flex gap-3 text-sm">
              <span className="font-semibold">제작 인원</span>
              <span className="text-zinc-500">{members}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Skills skills={skills} />
          </div>
        </div>
      </div>
    </article>
  )
}
