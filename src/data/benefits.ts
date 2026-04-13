export type Benefit = {
  id: string
  category: string
  concern: string
  answer: string
  point: string
  youtubeId?: string
  image?: string
}

export const BENEFITS: Benefit[] = [
  {
    id: 'writing',
    category: '판서',
    concern:
      '수학 판서가 정말 중요해요. 수식 쓸 때 끊기거나 늦게 따라오면 수업 맥이 끊기는데… 분필이나 보드마카만큼 진짜 빠른가요?',
    answer:
      '0.002초 응답속도. 첫 터치 반응이 2ms 미만으로, 원장님의 손놀림을 그대로 따라가는 즉각적인 필기감을 선사합니다. 1mm 정밀도로 미세한 수식도 오차 없이 표현합니다.',
    point: '초정밀 1mm 감지로 미세한 수식까지 완벽하게.',
    youtubeId: '9EZRDCEK7fk',
  },
  {
    id: 'visibility',
    category: '가독성',
    concern: '강의실 조명 때문에 빛이 반사돼서 안 보인다는 애들이 많아요. 지문이 흐릿하면 집중력도 떨어지고요.',
    answer:
      '4K UHD & 안티글레어 패널. 전용 안티글레어 패널로 빛 반사를 0에 가깝게 줄였습니다. 조명을 끄지 않아도 선명합니다.',
    point: '블루라이트 차단으로 장시간 수업에도 눈이 편안합니다.',
    youtubeId: 'YJJI_iTNKaA',
  },
  {
    id: 'multitouch',
    category: '멀티터치',
    concern: '학생 3~4명이 동시에 칠판으로 나와서 문제를 풀게 하고 싶어요. 인식 오류 안 날까요?',
    answer:
      '최대 40포인트 동시 인식. 여러 명이 동시에 풀이를 해도 버벅임이나 엉킴이 전혀 없습니다.',
    point: '손바닥 인식 지우개로 직관적인 판서 제어가 가능합니다.',
    youtubeId: 'pPHLDutXBns',
  },
  {
    id: 'record',
    category: '녹화·저장',
    concern: '결석생 보강을 매번 따로 하기 너무 힘들어요. 오늘 수업한 판서랑 목소리를 그대로 남길 순 없나요?',
    answer:
      '원클릭 수업 녹화. 별도 장비 없이 화면과 목소리를 고화질 영상으로 녹화합니다. 판서는 즉시 PDF로 저장해 단톡방 전송, 완벽한 복습 환경을 구축하세요.',
    point: '녹화 영상은 QR코드나 메일로 즉시 공유 가능합니다.',
    youtubeId: 'Ci1uy-5eEJg',
  },
  {
    id: 'mirroring',
    category: '무선 미러링',
    concern: '아이패드나 갤럭시탭으로 수업 자료를 만드는데, 매번 노트북 거치지 않고 바로 띄울 순 없나요?',
    answer:
      '안드로이드, iOS, Windows 기기 구분 없이 무선으로 화면을 공유합니다. 양방향 제어가 가능해 전자칠판 앞에서 기기를 직접 조작할 수도 있습니다.',
    point: '교실 어디서든 자유로운 무선 판서 수업이 가능합니다.',
    youtubeId: 'hSFAHFgniVU',
  },
  {
    id: 'as',
    category: 'A/S',
    concern: '제일 걱정되는 건 고장이에요. 수리 기사님 올 때까지 일주일씩 걸리면 그동안 수업은 어떻게 하죠?',
    answer:
      '수리 지연 시 수업 결손을 막기 위해 동일 수준의 대체 기기를 즉시 투입합니다. 학원 전문 엔지니어링 팀이 원장님의 수업권을 최우선으로 지킵니다.',
    point: '학관노·공부선배가 보증하는 학원 맞춤 밀착 케어.',
    image: '/assets/as-install-siheung.jpeg',
  },
]
