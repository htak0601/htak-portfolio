type SkillsProps = {
  skills: string[]
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li key={skill} className="rounded-full border border-zinc-300 px-3 py-1 text-sm">
          {skill}
        </li>
      ))}
    </ul>
  )
}
