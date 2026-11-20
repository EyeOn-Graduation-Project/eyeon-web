import type { Report } from '../types/report'

export const mockReports: Report[] = [
  { id: 'rep-001', incidentType: 'حادث انقلاب', source: 'camera', location: 'محور المشير طنطاوي، القاهرة الجديدة', status: 'new', createdAt: '2026-05-18T10:42:00' },
  { id: 'rep-002', incidentType: 'جسم غريب بالطريق', source: 'citizen', location: 'الطريق الدائري، نزلة المنيب', status: 'new', createdAt: '2026-05-18T10:44:00' },
  { id: 'rep-003', incidentType: 'تصادم مركبتين', source: 'camera', location: 'طريق القاهرة- الإسكندرية الصحراوي', status: 'new', createdAt: '2026-05-18T11:00:00' },
  { id: 'rep-004', incidentType: 'حفرة علي الطريق', source: 'citizen', location: 'محور 26 يوليو، اتجاه ميدان لبنان', status: 'new', createdAt: '2026-05-18T11:11:00' },
  { id: 'rep-005', incidentType: 'ازدحام غير معتاد', source: 'camera', location: 'كوبري أكتوبر، اتجاه مدينة نصر', status: 'under_review', createdAt: '2026-05-18T11:15:00' },
  { id: 'rep-006', incidentType: 'مركبة متوقفة', source: 'citizen', location: 'محور المشير طنطاوي، القاهرة الجديدة', status: 'under_review', createdAt: '2026-05-18T11:15:00' },
]