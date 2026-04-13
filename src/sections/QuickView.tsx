import SectionHeader from '../components/SectionHeader'
import YoutubeThumbnail from '../components/YoutubeThumbnail'

type Item = {
  title: string
  desc: string
  youtubeId?: string
  image?: string
}

const ITEMS: Item[] = [
  {
    youtubeId: 'Ofl5GWPY2lQ',
    title: '판서가 빠르게',
    desc: '손필기처럼 바로 따라오는 응답속도',
  },
  {
    youtubeId: 'bLcOVmdYWzM',
    title: '연결은 더 간편하게',
    desc: '선 없이, 복잡함 없이, 수업 준비 시간 단축',
  },
  {
    image: '/assets/as-install-suwon.jpeg',
    title: 'A/S는 더 든든하게',
    desc: '실설치 학원 검증 + 학관노 맞춤 케어',
  },
]

function QuickView() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="한눈에 보기"
          title={<>바쁜 원장님들을 위해, 한눈에</>}
          subtitle={<>전자칠판 선택의 핵심 3가지를 두괄식으로 정리했습니다.</>}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"
            >
              {item.youtubeId ? (
                <YoutubeThumbnail youtubeId={item.youtubeId} title={item.title} />
              ) : (
                <div className="aspect-[16/10] overflow-hidden bg-cream">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QuickView
