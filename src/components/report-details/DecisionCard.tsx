import CheckIcon from '../../assets/icons/check.svg?react'
import CloseIcon from '../../assets/icons/close.svg?react'

type DecisionCardProps = {
  disabled: boolean
  onConfirm: () => void
  onMarkFake: () => void
}

export default function DecisionCard({ disabled, onConfirm, onMarkFake }: DecisionCardProps) {
  return (
    <section className="flex flex-col gap-6 rounded-fig-m border-[0.6px] border-border-soft bg-white p-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-[18px] font-bold leading-[22px] text-primary">اتخاذ قرار المراجعة</h2>
        <p className="text-[14px] font-medium leading-5 text-gray">
          راجع بيانات البلاغ والوسائط المرفقة جيدًا قبل تسجيل القرار النهائي.
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          disabled={disabled}
          onClick={onConfirm}
          className="flex w-full items-center justify-center gap-2.5 rounded-fig-s bg-secondary p-2.5 text-[16px] font-bold leading-[19px] text-white transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:bg-secondary-disabled disabled:hover:opacity-100"
        >
          <span>تأكيد البلاغ</span>
          <CheckIcon className="size-2.5" />
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={onMarkFake}
          className="flex w-full items-center justify-center gap-2.5 rounded-fig-s border border-border-soft bg-white p-2.5 text-[16px] font-bold leading-[19px] text-gray transition-colors duration-200 hover:bg-prime-light disabled:cursor-not-allowed disabled:text-gray-light disabled:hover:bg-white"
        >
          <span>بلاغ غير صحيح</span>
          <CloseIcon className="size-2.5" />
        </button>
      </div>
    </section>
  )
}