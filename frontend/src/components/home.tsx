import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import type { IconType } from "react-icons";
import profilePhoto from "@/assets/profile.jpg";

type IconComponent = LucideIcon | IconType;

type SectionHeadingProps = {
  icon: IconComponent;
  title: string;
};

type ExperienceItemProps = {
  position: string;
  company: string;
  period: string;
  points: string[];
};

type ProjectCardProps = {
  icon: IconComponent;
  name: string;
  description: string;
};

type SkillProps = {
  icon: IconType;
  label: string;
};

export function SectionHeading({ icon: Icon, title }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-3">
      <Icon aria-hidden="true" className="size-5 shrink-0 text-(--color-accent)" />
      <h2 className="text-base font-semibold tracking-[0.2em] text-slate-100 uppercase">{title}</h2>
      <span className="h-px flex-1 bg-(--color-border)" />
    </div>
  );
}

/** A static import, so a missing photo fails the build and the served image is resized and cached for good. */
export function ProfilePhoto() {
  return (
    <Image
      alt="Andrea Cossio"
      className="aspect-square w-20 shrink-0 rounded-full border border-(--color-border-strong) object-cover"
      loading="eager"
      src={profilePhoto}
      width={80}
    />
  );
}

export function ExperienceItem({ position, company, period, points }: ExperienceItemProps) {
  return (
    <article>
      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold text-slate-100">{position}</h3>
        <p className="font-mono text-sm text-slate-500">{period}</p>
      </div>
      <p className="text-base font-medium text-(--color-accent)">{company}</p>
      <ul className="mt-3 space-y-2 text-base leading-relaxed text-slate-300">
        {points.map((point) => (
          <li
            key={point}
            className="relative pl-4 before:absolute before:left-0 before:text-(--color-accent) before:content-['–']"
          >
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ProjectCard({ icon: Icon, name, description }: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-lg border border-(--color-border) bg-(--color-surface-muted) p-5 transition-colors duration-200 hover:border-(--color-accent)">
      <Icon
        aria-hidden="true"
        className="size-6 text-slate-200 transition-colors duration-200 group-hover:text-(--color-accent)"
      />
      <h3 className="mt-3 text-lg font-semibold text-slate-100 transition-colors duration-200 group-hover:text-(--color-accent)">
        {name}
      </h3>
      <p className="mt-2 flex-1 text-base leading-relaxed text-slate-300">{description}</p>
    </article>
  );
}

export function Skill({ icon: Icon, label }: SkillProps) {
  return (
    <div className="group flex items-center gap-2.5 rounded-lg border border-(--color-border) bg-(--color-surface-muted) px-3.5 py-2.5 transition-colors duration-200 hover:border-(--color-accent)">
      <Icon
        aria-hidden="true"
        className="size-5 shrink-0 text-slate-100 transition-colors duration-200 group-hover:text-(--color-accent)"
      />
      <span className="pointer-events-none text-base text-slate-300 transition-colors duration-200 group-hover:text-slate-100">
        {label}
      </span>
    </div>
  );
}
