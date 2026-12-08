import type { Project } from "@/app/components/projects/types/project"

import ExperiaDetail from "@/app/components/projects/detail/ExperiaDetail"
import PortfolioDetail from "@/app/components/projects/detail/PortfolioDetail"
import TrunDetail from "@/app/components/projects/detail/TrunDetail"

export const projects = {
  trun: {
    title: "Trun",
    thumbnail: "/images/img_trun.png",
    skills: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "TanStack Query",
      "Zod",
    ],
    detail: TrunDetail,
  },
  experia: {
    title: "Experia",
    thumbnail: "/images/img_experia.webp",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Zod"],
    detail: ExperiaDetail,
  },
  portfolio: {
    title: "웹 포트폴리오",
    thumbnail: "/images/img_portfolio.png",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    detail: PortfolioDetail,
  },
} satisfies Record<string, Project>
