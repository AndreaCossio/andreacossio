import type { ReactNode } from "react";

type ProjectProps = {
  name: string;
  illustration: ReactNode;
  children: ReactNode;
};

/** A project: its illustration, its name, and a few informal words. Links go in the text. */
export function Project({ name, illustration, children }: ProjectProps) {
  return (
    <article>
      <div className="overflow-hidden rounded-lg">{illustration}</div>
      <h3 className="mt-5 text-xl font-bold text-white">{name}</h3>
      <p className="mt-2 leading-relaxed">{children}</p>
    </article>
  );
}
