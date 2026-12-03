import FilterSelect from '../ui/FilterSelect'
import SearchField from '../ui/SearchField'
import DateFilterBadge from '../ui/DateFilterBadge'
import { useIncidentTypes } from '../../hooks/useIncidentTypes'
import {
  allIncidentsLabel,
  dateFilterLabel,
  searchPlaceholder,
  sourceFilterOptions,
  statusFilterOptions,
} from '../../config/reportFilters'
import type { ReportFilters } from '../../types/report'

type ReportsFiltersProps = {
  filters: ReportFilters
  onFilterChange: <K extends keyof ReportFilters>(key: K, value: ReportFilters[K]) => void
}

function ReportsFilters({ filters, onFilterChange }: ReportsFiltersProps) {
  const incidentTypes = useIncidentTypes()
  const incidentOptions = [
    { value: 'all', label: allIncidentsLabel },
    ...incidentTypes.map((t) => ({ value: t, label: t })),
  ]

  return (
    <div className="flex shrink-0 items-center gap-5">
      <SearchField
        className="w-[225px]"
        value={filters.search}
        onChange={(v) => onFilterChange('search', v)}
        placeholder={searchPlaceholder}
      />
      <FilterSelect
        className="min-w-[130px]"
        value={filters.source}
        options={sourceFilterOptions}
        onChange={(v) => onFilterChange('source', v)}
      />
      <FilterSelect
        className="min-w-[149px]"
        value={filters.incidentType}
        options={incidentOptions}
        onChange={(v) => onFilterChange('incidentType', v)}
      />
      <FilterSelect
        className="min-w-[130px]"
        value={filters.status}
        options={statusFilterOptions}
        onChange={(v) => onFilterChange('status', v)}
      />
      <DateFilterBadge className="w-[87px]" label={dateFilterLabel} />
    </div>
  )
}

export default ReportsFilters