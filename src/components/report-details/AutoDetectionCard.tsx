import { formatClock } from '../../utils/formatClock'

type AutoDetectionCardProps = {
  confidence: number
  startedAt: string
  analysisSeconds: number
}

export default function AutoDetectionCard({ confidence, startedAt, analysisSeconds }: AutoDetectionCardProps) {
  return (
    <section className="rounded-fig-m border-[0.6px] border-border-soft bg-white">
      <div className="flex flex-col gap-2.5 px-6 pb-6 pt-6">
        <h2 className="text-[18px] font-bold leading-[22px] text-primary">معلومات الرصد الآلي</h2>

        <div className="flex items-center justify-between">
          <span className="text-caption font-medium leading-[14px] text-gray">درجة الثقة</span>
          <span className="text-caption font-medium leading-[14px] text-secondary">{confidence}%</span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-border-soft">
          <div className="h-full rounded-full bg-secondary" style={{ width: `${confidence}%` }} />
        </div>
      </div>

      <hr className="border-0 border-t-[0.6px] border-border-soft" />

      <div className="flex flex-col gap-2.5 px-6 py-6">
        <div className="flex h-[17px] items-center justify-between">
          <span className="text-body-s font-medium leading-[17px] text-gray">وقت بدء الرصد</span>
          <span dir="ltr" className="text-body-s font-bold leading-[17px] text-gray-dark">{formatClock(startedAt, true)}</span>
        </div>
        <div className="flex h-[17px] items-center justify-between">
          <span className="text-body-s font-medium leading-[17px] text-gray">مدة التحليل</span>
          <span className="text-body-s font-bold leading-[17px] text-gray-dark">{analysisSeconds} ثانية</span>
        </div>
      </div>
    </section>
  )
}