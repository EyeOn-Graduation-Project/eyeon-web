import StatCard from '../components/overview/StatCard'
import { statCardsConfig } from '../config/statCards'
import { useOverview } from '../hooks/useOverview'
import ReportSourcesCard from '../components/overview/ReportSourcesCard'
import LatestReportsCard from '../components/overview/LatestReportsCard'
import { useLatestReports } from '../hooks/useLatestReports'

type ErrorBannerProps = {
  message: string
  onRetry: () => void
}

function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-4 rounded-fig-s border border-red-200 bg-red-50 p-4 text-body-s text-red-700"
    >
      <span>{message}</span>
      <button type="button" onClick={onRetry} className="text-button underline">
        إعادة المحاولة
      </button>
    </div>
  )
}

function OverviewPage() {
  const overview = useOverview()
  const latest = useLatestReports()

  return (
    <div className="flex max-w-[1400px] flex-col gap-6">
      {overview.error && <ErrorBanner message={overview.error} onRetry={overview.retry} />}
      {latest.error && <ErrorBanner message={latest.error} onRetry={latest.retry} />}

      {overview.isLoading && !overview.stats && (
        <p role="status" className="text-caption text-gray-500">
          جاري التحميل...
        </p>
      )}

      {overview.stats && (
        <section className="grid grid-cols-4 gap-3">
          {overview.stats.map((stat) => {
            const { title, icon, tone } = statCardsConfig[stat.id]
            return (
              <StatCard
                key={stat.id}
                title={title}
                value={stat.value}
                note={stat.note}
                icon={icon}
                tone={tone}
              />
            )
          })}
        </section>
      )}

      <section className="flex items-start gap-6">
        <LatestReportsCard reports={latest.reports} />
        {overview.reportSources && (
          <ReportSourcesCard
            total={overview.reportSources.total}
            sources={overview.reportSources.sources}
          />
        )}
      </section>
    </div>
  )
}

export default OverviewPage