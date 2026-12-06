import CheckIcon from "../../assets/icons/check.svg?react";
import CloseIcon from "../../assets/icons/close.svg?react";

type DecisionCardProps = {
  disabled: boolean;
  onConfirm: () => void;
  onMarkFake: () => void;
};

export default function DecisionCard({
  disabled,
  onConfirm,
  onMarkFake,
}: DecisionCardProps) {
  return (
    <section className="flex flex-col gap-6 rounded-fig-m border-[0.6px] border-border-soft bg-white p-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-[18px] font-bold leading-[22px] text-primary">
          اتخاذ قرار المراجعة
        </h2>
        <p className="text-[14px] font-medium leading-5 text-gray">
          راجع بيانات البلاغ والوسائط المرفقة جيدًا قبل تسجيل القرار النهائي.
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          disabled={disabled}
          onClick={onConfirm}
          className="flex w-full items-center justify-center gap-2.5 rounded-fig-s bg-secondary p-2.5 text-[16px] font-bold leading-[19px] text-white transition-colors duration-200 hover:bg-secondary-hover disabled:cursor-not-allowed disabled:bg-secondary-disabled disabled:hover:bg-secondary-disabled"
        >
         <CheckIcon className="size-2.5" />
          <span>تأكيد البلاغ</span>
          
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={onMarkFake}
          className="flex w-full items-center justify-center gap-2.5 rounded-fig-s border border-border-light bg-white p-2.5 text-[16px] font-bold leading-[19px] text-gray transition-colors duration-200 hover:border-secondary hover:bg-secondary-soft hover:text-secondary disabled:cursor-not-allowed disabled:border-border-soft disabled:bg-white disabled:text-gray-light disabled:hover:border-border-soft disabled:hover:bg-white disabled:hover:text-gray-light"
        >
          <CloseIcon className="size-2.5" />
          <span>بلاغ غير صحيح</span>
          
        </button>
      </div>
    </section>
  );
}
