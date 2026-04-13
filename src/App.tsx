import { useState } from 'react'
import Hero from './sections/Hero'
import QuickView from './sections/QuickView'
import TransitionLine from './sections/TransitionLine'
import ProblemDialog from './sections/ProblemDialog'
import CoreBenefits from './sections/CoreBenefits'
import PricingTable from './sections/PricingTable'
import FinalCTA from './sections/FinalCTA'
import LeadModal from './components/LeadModal'
import FloatingMobileCTA from './components/FloatingMobileCTA'

function App() {
  const [leadOpen, setLeadOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const openLead = () => setLeadOpen(true)
  const closeLead = () => setLeadOpen(false)

  return (
    <div className="font-sans text-ink">
      <Hero onOpenLead={openLead} />
      <QuickView />
      <TransitionLine />
      <ProblemDialog />
      <CoreBenefits />
      <PricingTable onOpenLead={openLead} />
      <FinalCTA onOpenLead={openLead} />

      <LeadModal open={leadOpen} onClose={closeLead} onSuccess={() => setSubmitted(true)} />
      <FloatingMobileCTA onOpen={openLead} />

      {submitted ? (
        <div className="fixed inset-x-0 bottom-24 z-[90] mx-auto w-fit rounded-full bg-senior-blue px-5 py-3 text-sm font-bold text-white shadow-cta md:bottom-8">
          ✓ 신청이 접수되었습니다. 담당자가 곧 연락드릴게요.
        </div>
      ) : null}
    </div>
  )
}

export default App
