import { useLocation, useNavigate, useParams } from 'react-router-dom'
import BackButton from '../components/ui/BackButton'
import StatusBadge from '../components/ui/StatusBadge'
import AutoDetectionCard from '../components/report-details/AutoDetectionCard'
import DecisionCard from '../components/report-details/DecisionCard'
import ReportDetailsCard from '../components/report-details/ReportDetailsCard'
import ReportMediaCard from '../components/report-details/ReportMediaCard'
import SuccessBanner from '../components/report-details/SuccessBanner'
import { useReportDetails } from '../hooks/useReportDetails'

const bannerMessages = {
  confirmed: 'تم تأكيد البلاغ وتسجيل نتيجة المراجعة بنجاح.',
  fake: 'تم تصنيف البلاغ كبلاغ غير صحيح وتسجيل المراجعة.',
} as const

export default function ReportDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  const { details, status, isDecided, confirm, markFake } = useReportDetails(id)

  const from = (state as { from?: string } | null)?.from
  const isHistory = details?.status === 'confirmed' || details?.status === 'fake'
  const backPath = from ?? (isHistory ? '/reports-history' : '/incoming-reports')
  const goBack = () => navigate(backPath)

  if (!details || !status) {
    return (
      <div className="flex max-w-[1062px] flex-col gap-5">
        <BackButton label="العودة إلى البلاغات" onClick={() => navigate('/incoming-reports')} />
        <p className="text-button font-medium text-gray">البلاغ غير موجود.</p>
      </div>
    )
  }

  return (
    <div className="flex max-w-[1062px] flex-col gap-5">
      <div className="flex items-center justify-between">
        <BackButton label="العودة إلى البلاغات" onClick={goBack} />
        <StatusBadge status={status} />
      </div>

      {(status === 'confirmed' || status === 'fake') && (
        <SuccessBanner message={bannerMessages[status]} />
      )}

      <div className="flex items-start gap-5">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <ReportDetailsCard details={details} />
          <ReportMediaCard key={details.id} details={details} />
        </div>

        <div className="flex w-[315px] shrink-0 flex-col gap-5">
          <DecisionCard disabled={isDecided} onConfirm={confirm} onMarkFake={markFake} />
          {details.source === 'camera' && (
            <AutoDetectionCard
              confidence={details.confidence ?? 0}
              startedAt={details.detectionStartedAt ?? details.createdAt}
              analysisSeconds={details.analysisSeconds ?? 0}
            />
          )}
        </div>
      </div>
    </div>
  )
}