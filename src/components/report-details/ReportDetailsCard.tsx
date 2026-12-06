import CalendarIcon from '../../assets/icons/calendar.svg?react'
import CameraIcon from '../../assets/icons/camera.svg?react'
import LocationIcon from '../../assets/icons/location.svg?react'
import PhoneIcon from '../../assets/icons/phone.svg?react'
import UserIcon from '../../assets/icons/user.svg?react'
import WarningIcon from '../../assets/icons/warning.svg?react'
import { reportSourcesConfig } from '../../config/reportSources'
import type { ReportDetails } from '../../types/reportDetails'
import { formatReportDate, formatReportTime } from '../../utils/formatDateTime'
import DetailItem from './DetailItem'
import PriorityBadge from './PriorityBadge'

type ReportDetailsCardProps = {
  details: ReportDetails
}

export default function ReportDetailsCard({ details }: ReportDetailsCardProps) {
  const source = reportSourcesConfig[details.source]
  const dateTime = `${formatReportDate(details.createdAt)} · ${formatReportTime(details.createdAt)}`

  return (
    <section className="rounded-fig-s border border-border-soft bg-white">
      <header className="flex items-center justify-between gap-4 border-b border-border-soft px-6 py-5">
        <div>
          <p className="text-caption font-medium text-gray">رقم البلاغ</p>
          <p className="text-button font-bold text-primary">{details.id}</p>
        </div>
        {details.priority === 'high' && <PriorityBadge />}
      </header>

      <div className="flex flex-col gap-5 px-6 py-5">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
          <DetailItem icon={WarningIcon} label="نوع الواقعة" value={details.incidentType} />
          <DetailItem icon={source.icon} label="مصدر البلاغ" value={source.label} />
          <DetailItem icon={LocationIcon} label="الموقع" value={details.location} />

          {details.source === 'camera' ? (
            <DetailItem icon={CalendarIcon} label="التاريخ والوقت" value={dateTime} />
          ) : (
            <DetailItem icon={UserIcon} label="اسم المواطن" value={details.reporterName ?? '—'} />
          )}

          <DetailItem icon={LocationIcon} label="الإحداثيات" value={details.coordinates}ltr  />

          {details.source === 'camera' ? (
            <DetailItem icon={CameraIcon} label="معرّف الكاميرا" value={details.cameraId ?? '—'} />
          ) : (
            <>
              <DetailItem icon={PhoneIcon} label="رقم الهاتف" value={details.reporterPhone ?? '—'} ltr />
              <DetailItem icon={CalendarIcon} label="التاريخ والوقت" value={dateTime} />
            </>
          )}
        </div>

        <div className="rounded-fig-s bg-prime-light px-3 py-2.5">
          <p className="text-caption font-bold text-gray">وصف التنبيه</p>
          <p className="text-caption font-normal leading-5 text-gray">{details.description}</p>
        </div>
      </div>
    </section>
  )
}