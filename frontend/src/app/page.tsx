import { BarChart3, Boxes, Briefcase, FileText, Mail, Puzzle, Server, Wallet, Wrench } from "lucide-react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  SiAnsible,
  SiAppian,
  SiBun,
  SiCaddy,
  SiDocker,
  SiGit,
  SiKubernetes,
  SiLinux,
  SiNodedotjs,
  SiPostgresql,
  SiProxmox,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { ExperienceItem, ProfilePhoto, ProjectCard, SectionHeading, Skill } from "@/components/home";

// Here rather than in the layout, so the 404 page does not claim to be the home page.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const socials = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/AndreaCossio" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/andreacossio/" },
  { icon: Mail, label: "Email", href: "mailto:andreacossio96@outlook.com" },
  { icon: FileText, label: "CV", href: "/00_Andrea_Cossio_CV.pdf" },
];

const skillCategories = [
  {
    label: "Enterprise & Low-Code",
    skills: [{ icon: SiAppian, label: "Appian" }],
  },
  {
    label: "Web & Full-Stack",
    skills: [
      { icon: SiTypescript, label: "TypeScript" },
      { icon: SiReact, label: "React" },
      { icon: SiNodedotjs, label: "Node.js" },
      { icon: SiBun, label: "Bun" },
    ],
  },
  {
    label: "Backend & Data",
    skills: [
      { icon: SiPython, label: "Python" },
      { icon: SiPostgresql, label: "Postgres" },
    ],
  },
  {
    label: "Infrastructure & DevOps",
    skills: [
      { icon: SiDocker, label: "Docker" },
      { icon: SiProxmox, label: "Proxmox" },
      { icon: SiCaddy, label: "Caddy" },
      { icon: SiAnsible, label: "Ansible" },
      { icon: SiKubernetes, label: "Kubernetes" },
      { icon: SiLinux, label: "Linux" },
      { icon: SiGit, label: "Git" },
    ],
  },
];

/** The whole site: a static page, with all of its content in this file. */
export default function Home() {
  return (
    <main className="min-h-screen bg-(--color-bg) text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <header>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <ProfilePhoto />
              <div>
                <p className="text-xl font-bold tracking-tight sm:text-2xl">Andrea Cossio</p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-xs tracking-[0.15em] text-slate-500 uppercase">
                  Senior Appian Developer · Zurich
                  <svg
                    aria-hidden="true"
                    className="size-3 shrink-0 rounded-sm"
                    viewBox="0 0 32 32"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="32" height="32" fill="#FF0000" />
                    <rect x="13" y="6" width="6" height="20" fill="#fff" />
                    <rect x="6" y="13" width="20" height="6" fill="#fff" />
                  </svg>
                </p>
              </div>
            </div>
            <div className="-ml-2 flex items-center gap-0.5 sm:ml-0">
              {socials.map((social) => (
                <a
                  key={social.label}
                  className="rounded-md p-2.5 text-slate-300 transition-colors duration-200 hover:bg-(--color-surface-muted) hover:text-(--color-accent)"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <social.icon aria-hidden="true" className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 h-0.5 w-10 rounded-full bg-(--color-accent)" />

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-100 sm:text-xl">
            <span className="text-(--color-accent)">Engineer</span> by day.{" "}
            <span className="text-(--color-accent)">Homelabber</span> by night.
          </p>
        </header>

        <section className="mt-12">
          <SectionHeading icon={Briefcase} title="Experience" />
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            5+ years building software and automating business processes.
          </p>
          <div className="mt-8 space-y-10">
            <ExperienceItem
              position="Senior Appian Developer"
              company="LGT Capital Partners"
              period="Nov 2024 — Present"
              points={[
                "Digitize complex, compliance-driven workflows for a global alternative investment manager.",
                "Build reusable internal libraries and tooling that drastically reduce development time across teams.",
                "Author plugins for niche enterprise problems — including encryption handlers and automation tooling that cut developer effort by up to 90%.",
              ]}
            />
            <ExperienceItem
              position="Senior Appian Developer"
              company="Oettinger Davidoff AG"
              period="20XX — Oct 2024"
              points={[
                "Delivered compliance integrations connecting enterprise workflows to European regulatory systems.",
                "Established shared development patterns and libraries adopted across the platform team.",
              ]}
            />
            <ExperienceItem
              position="Appian Developer"
              company="KPMG Italy"
              period="20XX — 20XX"
              points={[
                "Digitized banking risk assessment processes, replacing manual, error-prone back-office work.",
                "Automated healthcare reimbursement workflows to improve throughput and accuracy.",
              ]}
            />
          </div>
        </section>

        <section className="mt-12">
          <SectionHeading icon={Boxes} title="Homelab & Projects" />
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Outside of enterprise work I&apos;m an active maker. I run a self-hosted infrastructure environment on
            low-power x86 hardware, and I scaffold modern full-stack tools for my own use.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <ProjectCard
              icon={Server}
              name="Homelab"
              description="Self-hosted services and networking on low-power x86 hardware, managed declaratively with Proxmox, Docker, Caddy, and Ansible."
            />
            <ProjectCard
              icon={Wallet}
              name="Auphi"
              description="A modern, high-performance personal finance tracker built on TanStack Start, React, Convex, and Bun — one of several small tools I build for myself."
            />
            <ProjectCard
              icon={BarChart3}
              name="Stats scrapers"
              description="Lightweight scrapers and statistics tools that collect and surface the data I care about."
            />
            <ProjectCard
              icon={Puzzle}
              name="Omni Toolkit"
              description="An open-source plugin and template suite for the Appian App Market, bridging enterprise gaps with practical tooling for other developers."
            />
          </div>
        </section>

        <section className="mt-12">
          <SectionHeading icon={Wrench} title="Skills" />
          <div className="mt-8 space-y-8">
            {skillCategories.map((category) => (
              <div key={category.label}>
                <h3 className="font-mono text-xs tracking-[0.15em] text-slate-400 uppercase">{category.label}</h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <Skill key={skill.label} icon={skill.icon} label={skill.label} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-(--color-border) pt-6 text-base text-slate-400">
          <p>
            <span className="text-(--color-accent)">{"// "}</span>Off-screen, you'll usually find me playing padel or
            cycling across the beautiful landscapes of Switzerland.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            &copy; <CurrentYear /> Andrea Cossio
          </p>
        </footer>
      </div>
    </main>
  );
}

/** Next needs the date cached to keep the page static. Refreshing it daily means a new year needs no redeploy. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}
