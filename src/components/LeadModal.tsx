import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { submitLead } from '../lib/submitLead'
import { mergeAndStoreUtm, type UtmContext } from '../lib/utm'
import type { LeadRecord } from '../types/lead'

type Props = {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

function LeadModal({ open, onClose, onSuccess }: Props) {
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [academyName, setAcademyName] = useState('')
  const [region, setRegion] = useState('')
  const [interestInch, setInterestInch] = useState('')
  const [installType, setInstallType] = useState('벽걸이')
  const [message, setMessage] = useState('')
  const [agree, setAgree] = useState(false)
  const [utm, setUtm] = useState<UtmContext>({})

  useEffect(() => {
    if (!open) return
    setLoading(false)
    setUtm(mergeAndStoreUtm(window.location.search))
  }, [open])

  if (!open) return null

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const payload: LeadRecord = {
      created_at: new Date().toISOString(),
      inquiry_type: 'study_promo_consult',
      formData: {
        name,
        phone,
        academyName,
        region,
        interestInch,
        installType,
        message,
        agree,
        entry_url: window.location.href,
        referrer: document.referrer,
        ...utm,
      },
    }
    setLoading(true)
    try {
      await submitLead(payload)
      onSuccess()
      onClose()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-t-3xl border border-line bg-white p-6 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-senior-blue">맞춤 상담 신청</p>
            <h3 className="mt-1 text-2xl font-black text-ink">강의실에 딱 맞는 견적·설치 제안</h3>
            <p className="mt-1 text-sm text-ink-soft">접수 후 평일 1영업일 이내 학관노 담당자가 연락드립니다.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink-soft"
          >
            닫기
          </button>
        </div>

        <form className="mt-5 grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-line px-3 py-3 text-sm focus:border-senior-blue focus:outline-none"
            placeholder="원장님 성함"
          />
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-xl border border-line px-3 py-3 text-sm focus:border-senior-blue focus:outline-none"
            placeholder="연락처 (예: 010-1234-5678)"
          />
          <input
            required
            value={academyName}
            onChange={(e) => setAcademyName(e.target.value)}
            className="rounded-xl border border-line px-3 py-3 text-sm focus:border-senior-blue focus:outline-none"
            placeholder="학원명"
          />
          <input
            required
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="rounded-xl border border-line px-3 py-3 text-sm focus:border-senior-blue focus:outline-none"
            placeholder="지역 (예: 서울 강남구)"
          />
          <select
            value={interestInch}
            onChange={(e) => setInterestInch(e.target.value)}
            className="rounded-xl border border-line px-3 py-3 text-sm focus:border-senior-blue focus:outline-none"
          >
            <option value="">관심 사이즈 (선택)</option>
            <option value="65">65인치 (소강의실)</option>
            <option value="75">75인치 (일반강의실)</option>
            <option value="86">86인치 (대강의실)</option>
            <option value="undecided">아직 결정 못 함</option>
          </select>
          <select
            value={installType}
            onChange={(e) => setInstallType(e.target.value)}
            className="rounded-xl border border-line px-3 py-3 text-sm focus:border-senior-blue focus:outline-none"
          >
            <option value="벽걸이">벽걸이 설치</option>
            <option value="스탠드">스탠드형 설치</option>
            <option value="상담필요">상담 후 결정</option>
          </select>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="min-h-24 rounded-xl border border-line px-3 py-3 text-sm focus:border-senior-blue focus:outline-none sm:col-span-2"
            placeholder="강의실 환경, 도입 시기, 궁금한 점 등을 적어주세요."
          />

          <label className="flex items-center gap-2 text-sm text-ink-soft sm:col-span-2">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              required
            />
            개인정보 수집·이용 동의 (필수)
          </label>

          <button
            disabled={loading}
            type="submit"
            className="cta-pulse mt-1 rounded-full bg-senior-blue px-4 py-4 text-base font-extrabold text-white shadow-cta disabled:opacity-60 sm:col-span-2"
          >
            {loading ? '전송 중…' : '맞춤 상담 신청 보내기'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default LeadModal
