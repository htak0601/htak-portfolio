import type { Project } from "@/app/components/projects/types/project"

import ExperiaDetail from "@/app/components/projects/detail/ExperiaDetail"
import PortfolioDetail from "@/app/components/projects/detail/PortfolioDetail"
import TrunDetail from "@/app/components/projects/detail/TrunDetail"

export const projects: Record<string, Project> = {
  trun: {
    title: "Trun",
    category: "팀 프로젝트",
    period: "2025.12 ~ 2026.01",
    members: "3인",
    image: "/images/img_trun.jpg",
    githubUrl: "https://github.com/codeit-fesi12-4/trun",
    deployUrl: "https://trun-project.vercel.app/",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "shadcn/ui",
      "Radix UI",
      "Zod",
    ],
    detail: TrunDetail,
  },

  experia: {
    title: "Experia",
    category: "팀 프로젝트",
    period: "2025.08 ~ 2025.09",
    members: "5인",
    image: "/images/img_experia.jpg",
    githubUrl: "https://github.com/ExplorerTheArea/Experia",
    deployUrl: "https://experia-dusky.vercel.app/",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Zod"],
    detail: ExperiaDetail,
  },

  portfolio: {
    title: "웹 포트폴리오",
    category: "개인 프로젝트",
    period: "2026.06 ~ 진행중",
    members: "1인",
    image: "/images/img_portfolio.jpg",
    githubUrl: "https://github.com/htak0601/htak-portfolio",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    detail: PortfolioDetail,
  },
}
