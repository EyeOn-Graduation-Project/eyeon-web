import { useEffect, useRef, useState } from "react";
import type { ComponentType, SVGProps } from "react";
import ArrowDownIcon from "../../assets/icons/arrow-down.svg?react";
import type { FilterOption } from "../../types/filters";

type FilterSelectProps<T extends string> = {
  value: T;
  options: FilterOption<T>[];
  onChange: (value: T) => void;
  className?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  alwaysActive?: boolean;
};

function FilterSelect<T extends string>({
  value,
  options,
  onChange,
  className = "",
  icon: Icon,
  alwaysActive = false,
}: FilterSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<T | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);
  const isActive = alwaysActive || open || value !== options[0].value;

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const textStyle = alwaysActive
    ? "font-bold text-primary"
    : isActive
      ? "font-medium text-gray-dark"
      : "font-medium text-gray";

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center ${Icon ? "justify-start" : "justify-between"} gap-2.5 rounded-[8px] border bg-white px-3 py-2 text-[14px] leading-[17px] transition-colors ${
          open ? "border-primary" : "border-border-soft"
        } ${textStyle}`}
      >
        {Icon && <Icon className="size-4 shrink-0" />}
        <span className="-my-1 truncate py-1">{selected?.label}</span>
        {!Icon && (
          <ArrowDownIcon
            className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          />
        )}
      </button>

      {open && (
        <ul
          role="listbox"
          onMouseLeave={() => setHovered(null)}
          className="absolute top-full -right-1.5 z-10 mt-0.5 w-max min-w-[calc(100%+12px)] border border-border-light bg-white"
        >
          {options.map((o) => {
            const highlighted =
              hovered === null ? o.value === value : hovered === o.value;
            return (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                onMouseEnter={() => setHovered(o.value)}
                onClick={() => {
                  onChange(o.value);
                  setHovered(null);
                  setOpen(false);
                }}
                className={`cursor-pointer whitespace-nowrap px-4 py-2 text-[14px] font-medium leading-[17px] transition-colors ${
                  highlighted ? "bg-secondary text-white" : "text-gray"
                }`}
              >
                {o.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default FilterSelect;
