import SectionHeader from '../components/SectionHeader'
import { PRICING_NOTES, PRICING_ROWS } from '../data/pricing'

type Props = { onOpenLead: () => void }

const SIZE_IMAGE: Record<string, string> = {
  '65': '/assets/install-65.jpeg',
  '75': '/assets/install-75.jpeg',
  '86': '/assets/install-86.jpeg',
}

function PricingTable({ onOpenLead }: Props) {
  return (
    <section id="pricing" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="LINE-UP · 공동구매 특별 가격"
          title={<>공부선배·학관노가 거품을 싹 걷어냈습니다</>}
          subtitle={<>예산에 따라 일시불 또는 렌탈을 선택할 수 있도록 설계했습니다.</>}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {PRICING_ROWS.map((row) => (
            <div
              key={row.inch}
              className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-cream">
                <img
                  src={SIZE_IMAGE[row.inch]}
                  alt={`${row.inch}인치 ${row.recommend} 실설치 사진`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-5 py-4 text-center">
                <div className="text-xl font-black text-ink">{row.inch}인치</div>
                <div className="text-xs font-bold text-senior-blue">{row.recommend}</div>
                <div className="mt-0.5 text-[10px] text-ink-soft">실제 학원 설치 사례</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
          <div className="hidden grid-cols-4 bg-senior-blue-soft px-6 py-4 text-xs font-bold uppercase tracking-wide text-senior-blue sm:grid">
            <div>사이즈</div>
            <div className="text-right">일시불 (VAT포함)</div>
            <div className="text-right">36개월 렌탈</div>
            <div className="text-right">60개월 렌탈</div>
          </div>
          <div className="divide-y divide-line">
            {PRICING_ROWS.map((row) => (
              <div
                key={row.inch}
                className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-4 sm:items-center sm:gap-2"
              >
                <div>
                  <div className="text-lg font-black text-ink">{row.inch}인치</div>
                  <div className="text-xs font-bold text-senior-blue">{row.recommend}</div>
                </div>
                <div className="flex items-baseline justify-between sm:block sm:text-right">
                  <span className="text-xs text-ink-soft sm:hidden">일시불</span>
                  <span className="text-base font-extrabold text-ink">{row.lumpSum}</span>
                </div>
                <div className="flex items-baseline justify-between sm:block sm:text-right">
                  <span className="text-xs text-ink-soft sm:hidden">36개월</span>
                  <span className="text-base font-extrabold text-ink">{row.rental36}</span>
                </div>
                <div className="flex items-baseline justify-between sm:block sm:text-right">
                  <span className="text-xs text-ink-soft sm:hidden">60개월</span>
                  <span className="text-base font-extrabold text-ink">{row.rental60}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ul className="mt-6 space-y-1.5 text-xs text-ink-soft">
          {PRICING_NOTES.map((n) => (
            <li key={n}>* {n}</li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenLead}
            className="cta-pulse rounded-full bg-senior-blue px-8 py-4 text-sm font-extrabold text-white shadow-cta sm:text-base"
          >
            우리 강의실에 맞는 견적 받기 →
          </button>
        </div>
      </div>
    </section>
  )
}

export default PricingTable
