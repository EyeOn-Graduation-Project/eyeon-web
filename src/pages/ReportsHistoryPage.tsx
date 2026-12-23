import ReportsHistoryCard from '../components/reports/ReportsHistoryCard'
import { useReportsHistory } from '../hooks/useReportsHistory'

function ReportsHistoryPage() {
  const {
    reports,
    total,
    page,
    totalPages,
    filters,
    updateFilter,
    setPage,
    isLoading,
    error,
    retry,
  } = useReportsHistory()

  return (
    <div className="max-w-[1400px]">
      {error && (
        <div
          role="alert"
          className="mb-4 flex items-center justify-between gap-4 rounded-fig-s border border-red-200 bg-red-50 p-4 text-body-s text-red-700"
        >
          <span>{error}</span>
          <button type="button" onClick={retry} className="text-button underline">
            إعادة المحاولة
          </button>
        </div>
      )}

      {isLoading && !error && (
        <p role="status" className="mb-2 text-caption text-gray-500">
          جاري التحميل...
        </p>
      )}

      <ReportsHistoryCard
        reports={reports}
        total={total}
        page={page}
        totalPages={totalPages}
        filters={filters}
        onFilterChange={updateFilter}
        onPageChange={setPage}
      />
    </div>
  )
}

export default ReportsHistoryPage