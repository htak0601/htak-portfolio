import type { ComponentType } from "react"

export type ProjectDetailProps = {
  skills: string[]
}

export type Project = {
  title: string
  thumbnail: string
  skills: string[]
  detail: ComponentType<ProjectDetailProps>
}
