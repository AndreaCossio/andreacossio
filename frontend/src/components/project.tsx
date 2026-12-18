import type { ReactNode } from "react";

type ProjectProps = {
  name: string;
  illustration: ReactNode;
  children: ReactNode;
};

/** A project: a small illustration on the left, its name and a few informal words on the right. Links go in the text. */
export function Project({ name, illustration, children }: ProjectProps) {
  return (
    <article className="flex items-start gap-5">
      <div className="w-24 shrink-0 overflow-hidden rounded-md sm:w-32">{illustration}</div>
      <div>
        <h3 className="font-bold text-white">{name}</h3>
        <p className="mt-1 text-sm leading-relaxed sm:text-base">{children}</p>
      </div>
    </article>
  );
}
