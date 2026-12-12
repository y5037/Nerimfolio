"use client";

import clsx from "clsx";
import { FrontendCategory } from "@/types/landing";

export const FRONTEND_CATEGORIES: FrontendCategory[] = [
  "live_products",
  "built_from_scratch",
];

type Props = {
  value: FrontendCategory;
  onChangeAction: (category: FrontendCategory) => void;
  counts?: Partial<Record<FrontendCategory, number>>;
};

export default function ProjectCategoryToggle({
  value,
  onChangeAction,
  counts,
}: Props) {
  const activeIndex = FRONTEND_CATEGORIES.indexOf(value);

  return (
    <div
      role="tablist"
      aria-label="프로젝트 분류"
      className={clsx(
        "relative grid grid-cols-2 p-1 rounded-full border border-solid border-[rgba(255,255,255,.3)] font-roboto font-light",
        "max-xs500:w-full max-xs500:max-w-[360px]",
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white",
          "transition-transform duration-300 ease-out",
        )}
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {FRONTEND_CATEGORIES.map((category) => {
        const isActive = category === value;
        const count = counts?.[category];
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChangeAction(category)}
            className={clsx(
              "relative z-[1] flex items-center justify-center gap-1.5 h-10 px-6 rounded-full whitespace-nowrap",
              "transition-colors duration-300",
              "max-xs500:min-w-0 max-xs500:h-9 max-xs500:px-2 max-xs500:gap-1 max-xs500:text-xs",
              isActive ? "text-black" : "text-gray300 lg900:hover:text-white",
            )}
          >
            {category}
            {count !== undefined && (
              <span
                className={clsx(
                  "text-xs tabular-nums max-xs500:text-[10px]",
                  isActive ? "text-black100" : "text-gray500",
                )}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
