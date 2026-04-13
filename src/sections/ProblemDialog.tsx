import DialogueBubble from '../components/DialogueBubble'
import SectionHeader from '../components/SectionHeader'

function ProblemDialog() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeader
          eyebrow="원장 대화로 보는 문제 인식"
          title={<>"화면이 크냐"가 아니라 "수업이 끊기지 않느냐"</>}
        />
        <div className="mt-12 flex flex-col gap-5">
          <DialogueBubble speaker="A">
            수학은 판서가 생명이잖아요. 조금이라도 늦게 따라오면 수업 맥이 툭툭 끊겨요. 그리고 애들 여럿 불러서 동시에
            풀이도 시키고 싶은데 기계가 버벅거릴까 봐 걱정이죠.
          </DialogueBubble>
          <DialogueBubble speaker="B">
            전 미러링요. 제 아이패드 연결할 때마다 선 꽂느라 수업 시간 5분씩 잡아먹는 게 너무 싫었어요. 가독성도
            걱정이고요.
          </DialogueBubble>
          <DialogueBubble speaker="A">
            제일 큰 건 A/S죠. 고장 났을 때 기사님 올 때까지 수업 어떻게 하나요? 넥소는 대체 장비를 준다니 그게 제일
            안심돼요.
          </DialogueBubble>
        </div>
        <div className="mt-10 rounded-3xl border border-line bg-white px-6 py-5 text-sm leading-relaxed text-ink shadow-soft sm:text-base">
          이게 지금 학원 전자칠판 도입 이후 원장님들이 <b>실제로 겪는 문제</b>입니다.
          <br />
          결국 중요한 건 <b className="text-senior-blue">"화면이 크냐"</b>가 아니라{' '}
          <b className="text-senior-blue">"수업이 끊기지 않느냐"</b>입니다.
        </div>
      </div>
    </section>
  )
}

export default ProblemDialog
