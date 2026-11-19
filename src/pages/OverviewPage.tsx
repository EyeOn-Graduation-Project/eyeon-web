import StatCard from '../components/overview/StatCard'
import { statCardsConfig } from '../config/statCards'
import { useOverviewStats } from '../hooks/useOverviewStats'
import ReportSourcesCard from '../components/overview/ReportSourcesCard'
import { useReportSources } from '../hooks/useReportSources'

function OverviewPage() {
  const stats = useOverviewStats()
  const reportSources = useReportSources()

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

        <div className="min-w-0 flex-1" />
          <ReportSourcesCard total={reportSources.total} sources={reportSources.sources} />
        

          </section>
     </div>
  )
}

export default OverviewPage