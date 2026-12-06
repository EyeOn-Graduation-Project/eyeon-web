type AutoDetectionCardProps = {
  confidence: number
  startedAt: string
  analysisSeconds: number
}

function formatTimeWithSeconds(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export default function AutoDetectionCard({ confidence, startedAt, analysisSeconds }: AutoDetectionCardProps) {
  return (
    <section className="rounded-fig-m border-[0.6px] border-border-soft bg-white">
      <div className="flex flex-col gap-2.5 border-b-[0.6px] border-border-soft p-6">
        <h2 className="text-[18px] font-bold leading-[22px] text-primary">معلومات الرصد الآلي</h2>

        <div className="flex items-center justify-between">
          <span className="text-caption font-medium text-gray">درجة الثقة</span>
          <span className="text-caption font-bold text-secondary">{confidence}%</span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-border-soft">
          <div className="h-full rounded-full bg-secondary" style={{ width: `${confidence}%` }} />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 p-6">
        <div className="flex items-center justify-between">
          <span className="text-caption font-medium text-gray">وقت بدء الرصد</span>
          <span dir="ltr" className="text-caption font-bold text-primary">{formatTimeWithSeconds(startedAt)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-caption font-medium text-gray">مدة التحليل</span>
          <span className="text-caption font-bold text-primary">{analysisSeconds} ثانية</span>
        </div>
      </div>
    </section>
  )
}