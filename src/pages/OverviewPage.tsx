import StatCard from '../components/overview/StatCard'
import { statCardsConfig } from '../config/statCards'
import { useOverviewStats } from '../hooks/useOverviewStats'
import ReportSourcesCard from '../components/overview/ReportSourcesCard'
import { useReportSources } from '../hooks/useReportSources'
import LatestReportsCard from '../components/overview/LatestReportsCard'
import { useLatestReports } from '../hooks/useLatestReports'

function OverviewPage() {
  const stats = useOverviewStats()
  const reportSources = useReportSources()
  const latestReports = useLatestReports()

  return (
    <div className="flex max-w-[1062px] flex-col gap-6">
      <section className="grid grid-cols-4 gap-3">
        {stats.map((stat) => {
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
 
      <section className="flex items-start gap-6">
          <LatestReportsCard reports={latestReports} />
          <ReportSourcesCard total={reportSources.total} sources={reportSources.sources} />
      </section>
     </div>
  )
}

export default OverviewPage