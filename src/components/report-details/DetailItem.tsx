import type { ComponentType, SVGProps } from 'react'

type DetailItemProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  value: string
  ltr?: boolean
}

export default function DetailItem({ icon: Icon, label, value, ltr = false }: DetailItemProps) {
  return (
    <div className="flex min-h-10 items-center gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-fig-s bg-secondary-soft text-secondary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-caption font-medium leading-[14px] text-gray">{label}</p>
        <p
          dir={ltr ? 'ltr' : undefined}
          className={`text-body-s font-medium leading-[17px] text-gray-dark ${ltr ? 'text-right' : ''}`}
        >
          {value}
        </p>
      </div>
    </div>
  )
}