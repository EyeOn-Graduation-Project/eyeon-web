import type { ReportStatus } from '../types/report'

const overrides = new Map<string, ReportStatus>()

export function getStatusOverride(id: string) {
  return overrides.get(id)
}

export function setStatusOverride(id: string, status: ReportStatus) {
  overrides.set(id, status)
}

export function getAllOverrides() {
  return Array.from(overrides.entries())
}