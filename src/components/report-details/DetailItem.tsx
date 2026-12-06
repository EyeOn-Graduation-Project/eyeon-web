import type { ComponentType, SVGProps } from 'react'

type DetailItemProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  value: string
}

export default function DetailItem({ icon: Icon, label, value }: DetailItemProps) {
  return (
    <div className="flex min-h-10 items-center gap-3">

      <span className="flex size-8 shrink-0 items-center justify-center rounded-fig-s bg-secondary-soft text-secondary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-caption font-medium text-gray">{label}</p>
        <p className="text-button font-bold text-primary">{value}</p>
      </div>
    </div>
  )
}