import { useParams } from 'react-router-dom'
import { useReportDetails } from '../hooks/useReportDetails'

export default function ReportDetailsPage() {
  const { id } = useParams()
  const { details } = useReportDetails(id)
  return <pre dir="ltr">{JSON.stringify(details, null, 2)}</pre>
}