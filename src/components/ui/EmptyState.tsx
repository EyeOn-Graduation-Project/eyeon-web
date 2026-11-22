import EmptyIllustration from '../../assets/illustrations/empty-reports.svg?react'

function EmptyState({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center gap-12">
      <EmptyIllustration className="h-[212px] w-[242px]" />
      <p className="text-button font-bold text-primary">{title}</p>
    </div>
  )
}

export default EmptyState