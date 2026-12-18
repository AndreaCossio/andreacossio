import type { ReactNode } from "react";

type EntryProps = {
  /** When it happened, such as "2024" or "2021–2024". */
  when: string;
  children: ReactNode;
};

/**
 * One row of the page's timeline: the dates in a narrow column on the left, what happened on the right. On small screens
 * the dates sit above. Colors come from the section around it, so it works on both night and day.
 */
export function Entry({ when, children }: EntryProps) {
  return (
    <div className="grid gap-x-10 gap-y-2 md:grid-cols-[8rem_1fr]">
      <p className="text-sm font-semibold tabular-nums opacity-70 md:pt-1">{when}</p>
      <div>{children}</div>
    </div>
  );
}
