import ArrowIcon from '../../assets/icons/arrow-right.svg?react'

type PaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

const arrowStyle =
  'flex size-6 items-center justify-center text-gray transition-colors hover:text-secondary disabled:cursor-not-allowed disabled:text-gray-light disabled:hover:text-gray-light'

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav dir="ltr" aria-label="التنقل بين الصفحات" className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="الصفحة السابقة"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className={arrowStyle}
      >
        <ArrowIcon className="h-auto w-4 rotate-180" />
      </button>

      {pages.map((number) => (
        <button
          key={number}
          type="button"
          aria-current={number === page ? 'page' : undefined}
          onClick={() => onPageChange(number)}
          className={`size-6 text-[14px] transition-colors ${
            number === page ? 'font-bold text-secondary' : 'font-medium text-gray hover:text-secondary'
          }`}
        >
          {number}
        </button>
      ))}

      <button
        type="button"
        aria-label="الصفحة التالية"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className={arrowStyle}
      >
        <ArrowIcon className="h-auto w-4" />
      </button>
    </nav>
  )
}