import { useParams } from 'react-router-dom'
import ReportDetailsCard from '../components/report-details/ReportDetailsCard'
import { useReportDetails } from '../hooks/useReportDetails'

export default function ReportDetailsPage() {
  const { id } = useParams()
  const { details } = useReportDetails(id)
  if (!details) return <p>البلاغ غير موجود</p>
  return (
    <div className="max-w-[727px]">
      <ReportDetailsCard details={details} />
    </div>
  )
}