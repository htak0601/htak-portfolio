import type { ComponentType } from "react"

export type ProjectDetailProps = {
  skills: string[]
}

export type Project = {
  title: string
  category: string
  period: string
  members: string
  skills: string[]
  image: string
  githubUrl?: string
  deployUrl?: string
  detail: ComponentType<ProjectDetailProps>
}
