import SectionHeader from '../components/SectionHeader'
import DialogueBubble from '../components/DialogueBubble'
import YoutubeThumbnail from '../components/YoutubeThumbnail'
import { BENEFITS } from '../data/benefits'

function CoreBenefits() {
  return (
    <section id="benefits" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="핵심 베네핏"
          title={<>단순히 화면 큰 칠판이 아닙니다</>}
          subtitle={<>판서·연결·저장·A/S까지 한 번에 해결되는 수업 흐름의 변화</>}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <DialogueBubble speaker="B">
            근데 이건 좀 다르더라고요. 단순히 화면 큰 칠판이 아니에요.
          </DialogueBubble>
          <DialogueBubble speaker="A">
            맞아요. 설치만 해주는 게 아니라 수업 흐름 자체를 바꾸는 쪽에 가깝더라고요.
          </DialogueBubble>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {BENEFITS.map((b, i) => (
            <article
              key={b.id}
              className="rounded-3xl border border-line bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-senior-blue-soft px-2.5 py-1 text-[11px] font-bold text-senior-blue">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-extrabold text-ink">{b.category}</span>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-line">
                {b.youtubeId ? (
                  <YoutubeThumbnail youtubeId={b.youtubeId} title={b.category} />
                ) : (
                  <div className="aspect-[16/10] bg-cream">
                    <img src={b.image} alt={b.category} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                )}
              </div>
              <div className="mt-4 rounded-2xl bg-cream px-4 py-3 text-sm text-ink-soft">
                <p className="text-[11px] font-bold text-ink-soft/80">원장 고민</p>
                <p className="mt-1 leading-relaxed text-ink">"{b.concern}"</p>
              </div>
              <div className="mt-3 rounded-2xl bg-senior-blue px-4 py-4 text-sm text-white">
                <p className="text-[11px] font-bold text-sunny-orange">NEXO Answer</p>
                <p className="mt-1 leading-relaxed">{b.answer}</p>
              </div>
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-orange-soft px-3 py-2.5 text-xs font-bold text-ink">
                <span className="text-sunny-orange">★</span>
                <span>{b.point}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CoreBenefits
