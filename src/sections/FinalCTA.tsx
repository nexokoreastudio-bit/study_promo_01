import DialogueBubble from '../components/DialogueBubble'

type Props = { onOpenLead: () => void }

function FinalCTA({ onOpenLead }: Props) {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      <div className="relative mx-auto max-w-3xl px-5">
        <div className="grid gap-4">
          <DialogueBubble speaker="A">
            수학 원장님들, 판서 스트레스에서 해방되세요. 삶의 질이 달라집니다.
          </DialogueBubble>
          <DialogueBubble speaker="B">
            연결 안 돼서 식은땀 흘리던 날들은 이제 끝입니다. 직접 상담받아보세요.
          </DialogueBubble>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-white p-8 text-center shadow-card sm:p-12">
          <p className="text-xs font-bold text-senior-blue">학관노 × 공부선배 공동구매</p>
          <h3 className="mt-3 text-2xl font-black leading-tight text-ink sm:text-[36px]">
            고민은 배송과<br />
            <span className="text-senior-blue">수업 혁신</span>만 늦출 뿐입니다.
          </h3>
          <p className="mt-4 text-sm text-ink-soft sm:text-base">
            원장님의 강의실 환경에 딱 맞는 맞춤 견적과 설치 위치를 제안해 드립니다.
          </p>
          <button
            type="button"
            onClick={onOpenLead}
            className="cta-pulse mt-8 rounded-full bg-senior-blue px-8 py-4 text-sm font-black text-white shadow-cta sm:text-base"
          >
            지금 바로 맞춤 상담 신청하기 →
          </button>
          <p className="mt-4 text-xs text-ink-soft">평일 1영업일 이내 학관노 담당자가 연락드립니다.</p>
        </div>

        <footer className="mt-12 text-center text-xs text-ink-soft">
          © {new Date().getFullYear()} NEXO Korea · 학관노 × 공부선배 공동구매 ·{' '}
          <span>NEXO NX-H Series</span>
        </footer>
      </div>
    </section>
  )
}

export default FinalCTA
