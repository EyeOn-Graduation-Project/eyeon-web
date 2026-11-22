import type { Report } from '../types/report'

type ReportTemplate = Omit<Report, 'id' | 'createdAt'> & { time: string }

const templates: ReportTemplate[] = [
  { incidentType: 'حادث انقلاب', source: 'camera', location: 'محور المشير طنطاوي، القاهرة الجديدة', status: 'new', time: '10:42' },
  { incidentType: 'جسم غريب بالطريق', source: 'citizen', location: 'الطريق الدائري، نزلة المنيب', status: 'new', time: '10:44' },
  { incidentType: 'تصادم مركبتين', source: 'camera', location: 'طريق القاهرة - الإسكندرية الصحراوي', status: 'new', time: '11:00' },
  { incidentType: 'حفرة على الطريق', source: 'citizen', location: 'محور 26 يوليو، اتجاه ميدان لبنان', status: 'new', time: '11:11' },
  { incidentType: 'ازدحام غير معتاد', source: 'camera', location: 'كوبري أكتوبر، اتجاه مدينة نصر', status: 'under_review', time: '11:15' },
  { incidentType: 'مركبة متوقفة', source: 'citizen', location: 'محور المشير طنطاوي، القاهرة الجديدة', status: 'under_review', time: '11:15' },
]

export const mockReports: Report[] = Array.from({ length: 500 }, (_, index) => {
  const { time, ...template } = templates[index % templates.length]
  return {
    id: `rep-${String(index + 1).padStart(3, '0')}`,
    ...template,
    createdAt: `2026-05-18T${time}:00`,
  }
})