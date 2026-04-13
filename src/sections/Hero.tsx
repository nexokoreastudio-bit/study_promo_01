type Props = { onOpenLead: () => void }

function Hero({ onOpenLead }: Props) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-senior-blue-soft blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-32 h-80 w-80 rounded-full bg-orange-soft blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-24">
        <div className="break-keep">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-bold tracking-tight text-ink shadow-soft">
              학관노 × 공부선배 <span className="ml-1 text-senior-blue">첫 공동구매</span>
            </span>
            <span className="inline-flex items-center rounded-full bg-senior-blue px-3 py-1.5 text-[11px] font-bold tracking-tight text-white">
              NEXO NX-H 시리즈
            </span>
          </div>

          <h1 className="mt-7 text-[30px] font-black leading-[1.22] tracking-tight text-ink sm:text-[42px] sm:leading-[1.18] lg:text-[50px]">
            <span className="block">원장님, 전자칠판…</span>
            <span className="block">큰맘 먹고 들였다가 결국</span>
            <span className="mt-1 block">
              <mark className="bg-orange-soft px-1.5 text-sunny-orange">
                "거대한 유튜브 재생기"
              </mark>
              <span className="text-ink">로</span>
            </span>
            <span className="block">쓰고 계시진 않나요?</span>
          </h1>

          <p className="mt-7 max-w-[34rem] text-[15px] leading-[1.75] text-ink-soft sm:text-base">
            판서 지연, 복잡한 연결, 관리 부실…
            <br className="hidden sm:block" />
            이 모든 스트레스의 마침표.
            <br />
            학원 현장을 누구보다 잘 아는{' '}
            <b className="text-ink">공부선배</b>와 <b className="text-ink">학관노</b>가{' '}
            검증한 <b className="text-senior-blue">NEXO NX-H 시리즈</b>를 가져왔습니다.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onOpenLead}
              className="cta-pulse rounded-full bg-senior-blue px-7 py-4 text-sm font-extrabold text-white shadow-cta sm:text-base"
            >
              맞춤 상담 신청하기 →
            </button>
            <a
              href="#pricing"
              className="rounded-full border border-line bg-white px-7 py-4 text-center text-sm font-bold text-ink transition hover:border-senior-blue hover:text-senior-blue sm:text-base"
            >
              공동구매 가격 보기
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {[
              { v: '2ms', l: '판서 응답' },
              { v: '40포인트', l: '동시 멀티터치' },
              { v: '3-OS', l: '무선 미러링' },
              { v: '대체장비', l: 'A/S 즉시투입' },
            ].map((s) => (
              <div
                key={s.l}
                className="flex flex-col items-center justify-center rounded-2xl border border-line bg-white px-2 py-3.5 text-center shadow-soft"
              >
                <div className="text-base font-black tracking-tight text-senior-blue sm:text-[17px]">{s.v}</div>
                <div className="mt-1 text-[11px] font-medium text-ink-soft sm:text-xs">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 rounded-[2.2rem] bg-senior-blue/10 blur-2xl" />
          <img
            src="/assets/hero-product.jpeg"
            alt="NEXO NX-H 전자칠판 실제 학원 설치 모습"
            className="relative mx-auto aspect-[4/5] w-full max-w-md rounded-3xl border border-line object-cover shadow-card"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
