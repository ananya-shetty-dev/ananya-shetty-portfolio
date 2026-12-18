interface SectionTitleProps {
  kicker: string
  title: string
  intro?: string
}

export function SectionTitle({ kicker, title, intro }: SectionTitleProps) {
  return (
    <div className="sec-head">
      <div className="k">{kicker}</div>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  )
}
