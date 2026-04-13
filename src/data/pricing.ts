export type PricingRow = {
  inch: '65' | '75' | '86'
  recommend: string
  lumpSum: string
  rental36: string
  rental60: string
}

export const PRICING_ROWS: PricingRow[] = [
  {
    inch: '65',
    recommend: '소강의실 추천',
    lumpSum: '2,227,500원',
    rental36: '월 82,500원',
    rental60: '월 57,200원',
  },
  {
    inch: '75',
    recommend: '일반강의실 추천',
    lumpSum: '2,722,500원',
    rental36: '월 100,100원',
    rental60: '월 70,400원',
  },
  {
    inch: '86',
    recommend: '대강의실 추천',
    lumpSum: '3,415,500원',
    rental36: '월 125,400원',
    rental60: '월 88,000원',
  },
]

export const PRICING_NOTES = [
  '벽걸이 기준 금액이며 스탠드형 선택 시 소정의 비용이 추가됩니다.',
  '소유권은 렌탈 기간 완납 시 구매자에게 이전됩니다.',
  '공동구매 기준가는 공부선배·학관노가 거품을 걷어낸 가격입니다.',
]
