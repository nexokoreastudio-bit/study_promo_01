import type { ReactNode } from 'react'

type Props = {
  speaker: 'A' | 'B'
  children: ReactNode
}

const STYLE_BY_SPEAKER = {
  A: {
    align: 'items-start',
    bubble: 'bg-senior-blue text-white rounded-2xl rounded-tl-sm',
    label: '원장 A',
    badge: 'bg-senior-blue text-white',
  },
  B: {
    align: 'items-end',
    bubble: 'bg-senior-blue-soft text-ink rounded-2xl rounded-tr-sm border border-senior-blue/15',
    label: '원장 B',
    badge: 'bg-sunny-orange text-white',
  },
} as const

function DialogueBubble({ speaker, children }: Props) {
  const s = STYLE_BY_SPEAKER[speaker]
  return (
    <div className={`flex flex-col ${s.align} gap-1.5`}>
      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${s.badge}`}>
        {s.label} 원장님
      </span>
      <div className={`max-w-[88%] px-4 py-3 text-[15px] leading-relaxed shadow-soft ${s.bubble}`}>
        {children}
      </div>
    </div>
  )
}

export default DialogueBubble
