import ArrowIcon from "../../assets/icons/arrow-right.svg?react";
import { getPageItems } from "../../utils/getPageItems";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const arrowStyle =
  "flex size-6 items-center justify-center text-gray transition-colors hover:text-secondary disabled:cursor-not-allowed disabled:text-gray-light disabled:hover:text-gray-light";

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const items = getPageItems(page, totalPages);

  return (
    <nav
      dir="ltr"
      aria-label="التنقل بين الصفحات"
      className="flex items-center gap-1.5"
    >
      <button
        type="button"
        aria-label="الصفحة السابقة"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className={arrowStyle}
      >
        <ArrowIcon className="h-auto w-4 rotate-180" />
      </button>

      {items.map((item) =>
        typeof item === "number" ? (
          <button
            key={item}
            type="button"
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={`h-6 min-w-6 text-[14px] transition-colors ${
              item === page
                ? "font-bold text-secondary"
                : "font-medium text-gray hover:text-secondary"
            }`}
          >
            {item}
          </button>
        ) : (
          <span
            key={item}
            className="flex h-6 min-w-6 items-center justify-center text-[14px] text-gray"
          >
            …
          </span>
        ),
      )}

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
  );
}
