import type { HistoryReportStatus, Report } from '../types/report'

type HistoryTemplate = Omit<Report, 'id' | 'createdAt' | 'status'> & {
  status: HistoryReportStatus
  time: string
}

const templates: HistoryTemplate[] = [
  { incidentType: 'حادث انقلاب', source: 'camera', location: 'محور المشير طنطاوي، القاهرة الجديدة', status: 'confirmed', time: '10:42' },
  { incidentType: 'جسم غريب بالطريق', source: 'citizen', location: 'الطريق الدائري، نزلة المنيب', status: 'fake', time: '10:44' },
  { incidentType: 'تصادم مركبتين', source: 'camera', location: 'طريق القاهرة - الإسكندرية الصحراوي', status: 'confirmed', time: '11:00' },
  { incidentType: 'حفرة على الطريق', source: 'citizen', location: 'محور 26 يوليو، اتجاه ميدان لبنان', status: 'fake', time: '11:11' },
  { incidentType: 'ازدحام غير معتاد', source: 'camera', location: 'كوبري أكتوبر، اتجاه مدينة نصر', status: 'confirmed', time: '11:15' },
  { incidentType: 'مركبة متوقفة', source: 'citizen', location: 'محور المشير طنطاوي، القاهرة الجديدة', status: 'fake', time: '11:15' },
]

const REPORTS_PER_DAY = 14

export const mockHistoryReports: Report[] = Array.from({ length: 400 }, (_, index) => {
  const { time, ...template } = templates[index % templates.length]
  const [hours, minutes] = time.split(':').map(Number)

  const date = new Date()
  date.setDate(date.getDate() - Math.floor(index / REPORTS_PER_DAY))
  date.setHours(hours, minutes, 0, 0)

  return {
    id: `rep-${index + 501}`,
    ...template,
    createdAt: date.toISOString(),
  }
})