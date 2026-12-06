import type { Report } from '../types/report'
import type { ReportDetails } from '../types/reportDetails'
import { mockReports } from './mockReports'
import { mockHistoryReports } from './mockHistoryReports'
import incidentVideo from '../assets/images/incident-video.jpg'
import incidentPhoto from '../assets/images/incident-photo.jpg'
const allReports: Report[] = [...mockReports, ...mockHistoryReports]

export function findMockReport(id: string): Report | undefined {
  return allReports.find((report) => report.id === id)
}

  const media = {
  videoThumbnail: incidentVideo,
  photo: incidentPhoto,
  videoDuration: '00:24',
  videoUrl: '/sample.mp4',
}

export function buildMockDetails(report: Report): ReportDetails {

const base = {
    ...report,
    coordinates: '30.0278, 31.4634',
    description: 'عربيتين خبطوا في بعض',
    media,
  }

  

  if (report.source === 'camera') {
    return {
      ...base,
      priority: 'high',
      cameraId: 'cam-01',
      confidence: 92,
      detectionStartedAt: report.createdAt,
      analysisSeconds: 26,
      description:
        'رصد النظام توقفًا مفاجئًا لمركبتين في الحارة اليمنى مع وجود عائق جزئي لحركة المرور. تم إنشاء التنبيه تلقائيًا بواسطة نظام تحليل الفيديو.',
    }
  }

  return {
    ...base,
    reporterName: 'أحمد محمد',
    reporterPhone: '+201006343758',
  }
}