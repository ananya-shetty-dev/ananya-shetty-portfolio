interface SectionHeadingProps {
  kicker: string
  title: string
  intro?: string
}

export function SectionHeading({ kicker, title, intro }: SectionHeadingProps) {
  return (
    <>
      <div className="k">{kicker}</div>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </>
  )
}
