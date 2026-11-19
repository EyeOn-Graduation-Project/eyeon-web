import type { ComponentType, SVGProps } from 'react'
import type { ReportSourceId } from '../types/overview'
import CameraIcon from '../assets/icons/camera.svg?react'
import UserIcon from '../assets/icons/user.svg?react'

export type SourceTone = 'secondary' | 'accent'

type ReportSourceConfig = {
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  tone: SourceTone
}

export const reportSourcesConfig: Record<ReportSourceId, ReportSourceConfig> = {
  camera: { label: 'كاميرا ذكية', icon: CameraIcon, tone: 'secondary' },
  citizen: { label: 'مواطن', icon: UserIcon, tone: 'accent' },
}