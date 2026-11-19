import StatCard from '../components/overview/StatCard'
import { statCardsConfig } from '../config/statCards'
import { useOverviewStats } from '../hooks/useOverviewStats'

function OverviewPage() {
  const stats = useOverviewStats()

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

    </div>
  )
}

export default OverviewPage