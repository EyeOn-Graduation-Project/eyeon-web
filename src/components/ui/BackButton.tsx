type BackButtonProps = {
  label: string
  onClick: () => void
}

export default function BackButton({ label, onClick }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-2 text-[16px] font-bold leading-[19px] text-gray transition-colors duration-200 hover:text-secondary"
    >
  
      <span className="flex size-10 shrink-0 items-center justify-center rounded-fig-s border border-border-soft bg-white">
        <svg
          width="20"
          height="18"
          viewBox="0 0 20 18"
          fill="none"
          className="text-gray transition-colors duration-200 group-hover:text-secondary"
          aria-hidden="true"
        >
          <path
            d="M8 4l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{label}</span>
    </button>
  )
}