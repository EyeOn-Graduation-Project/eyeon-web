export type FilterOption<T extends string = string> = {
  value: T
  label: string
}
export type DateRangeId = 'today' | 'last7' | 'last30'