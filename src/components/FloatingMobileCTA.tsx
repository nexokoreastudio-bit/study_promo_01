type Props = { onOpen: () => void }

function FloatingMobileCTA({ onOpen }: Props) {
  return (
    <aside
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-4 py-3 backdrop-blur md:hidden"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.75rem)' }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="cta-pulse flex w-full items-center justify-center gap-2 rounded-full bg-senior-blue px-4 py-3.5 text-sm font-extrabold text-white shadow-cta"
      >
        지금 바로 맞춤 상담 신청하기 →
      </button>
    </aside>
  )
}

export default FloatingMobileCTA
