import TickCircleIcon from '../../assets/icons/tick-circle.svg?react'

type SuccessBannerProps = {
  message: string
}

export default function SuccessBanner({ message }: SuccessBannerProps) {
  return (
    <div
      role="status"
      className="flex items-center gap-2.5 rounded-fig-s border border-success-border bg-success-light p-6 text-success-text"
    >

      <TickCircleIcon className="size-7 shrink-0" />
      <p className="text-button font-medium">{message}</p>
    </div>
  )
}