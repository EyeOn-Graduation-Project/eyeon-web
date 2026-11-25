import FilterSelect from '../ui/FilterSelect'
import SearchField from '../ui/SearchField'
import CalendarIcon from '../../assets/icons/calendar.svg?react'
import { useIncidentTypes } from '../../hooks/useIncidentTypes'
import {
  allIncidentsLabel,
  dateRangeOptions,
  resultFilterOptions,
  searchPlaceholder,
  sourceFilterOptions,
} from '../../config/reportFilters'
import type { HistoryReportFilters } from '../../types/report'

type ReportsHistoryFiltersProps = {
  filters: HistoryReportFilters
  onFilterChange: <K extends keyof HistoryReportFilters>(
    key: K,
    value: HistoryReportFilters[K],
  ) => void
}

function ReportsHistoryFilters({ filters, onFilterChange }: ReportsHistoryFiltersProps) {
  const incidentTypes = useIncidentTypes()
  const incidentOptions = [
    { value: 'all', label: allIncidentsLabel },
    ...incidentTypes.map((t) => ({ value: t, label: t })),
  ]

  return (
    <div className="flex items-center gap-5">
      <SearchField
        className="w-[225px]"
        value={filters.search}
        onChange={(v) => onFilterChange('search', v)}
        placeholder={searchPlaceholder}
      />
      <FilterSelect
        className="w-[130px]"
        value={filters.source}
        options={sourceFilterOptions}
        onChange={(v) => onFilterChange('source', v)}
      />
      <FilterSelect
        className="w-[149px]"
        value={filters.incidentType}
        options={incidentOptions}
        onChange={(v) => onFilterChange('incidentType', v)}
      />
      <FilterSelect
        className="w-[130px]"
        value={filters.result}
        options={resultFilterOptions}
        onChange={(v) => onFilterChange('result', v)}
      />
      <FilterSelect
        className="w-[110px]"
        value={filters.dateRange}
        options={dateRangeOptions}
        onChange={(v) => onFilterChange('dateRange', v)}
        icon={CalendarIcon}
        alwaysActive
      />
    </div>
  )
}

export default ReportsHistoryFilters