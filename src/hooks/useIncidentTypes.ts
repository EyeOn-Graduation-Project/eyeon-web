import { incidentTypeLabelByApi } from '../config/incidentTypes'

const incidentTypes = Object.values(incidentTypeLabelByApi)

export function useIncidentTypes() {
  return incidentTypes
}