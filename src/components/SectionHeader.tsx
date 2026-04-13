import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  invert?: boolean
}

function SectionHeader({ eyebrow, title, subtitle, align = 'center', invert = false }: Props) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const titleColor = invert ? 'text-white' : 'text-ink'
  const subColor = invert ? 'text-white/70' : 'text-ink-soft'
  const eyebrowClass = invert
    ? 'bg-white/10 text-white border border-white/20'
    : 'bg-senior-blue-soft text-senior-blue'
  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow ? (
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${eyebrowClass}`}>
          {eyebrow}
        </span>
      ) : null}
      <h2 className={`text-2xl font-black leading-snug sm:text-[32px] ${titleColor}`}>{title}</h2>
      {subtitle ? <p className={`max-w-2xl text-sm leading-relaxed sm:text-base ${subColor}`}>{subtitle}</p> : null}
    </div>
  )
}

export default SectionHeader
