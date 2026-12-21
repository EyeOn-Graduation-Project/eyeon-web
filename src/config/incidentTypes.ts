
export const incidentTypeLabelByApi: Record<string, string> = {
  Accident: 'تصادم مركبتين',
  Rollover: 'حادث انقلاب',
  Pothole: 'حفرة على الطريق',
  UnusualCongestion: 'ازدحام غير معتاد',
  ForeignObject: 'جسم غريب بالطريق',
  StoppedVehicle: 'مركبة متوقفة',
  Other: 'أخرى',
}

export const incidentTypeApiByLabel: Record<string, string> = Object.fromEntries(
  Object.entries(incidentTypeLabelByApi).map(([api, label]) => [label, api]),
)