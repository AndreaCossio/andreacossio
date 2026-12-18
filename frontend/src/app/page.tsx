import type { Metadata } from "next";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { LuFileText, LuMail } from "react-icons/lu";
import profilePhoto from "@/assets/profile.jpg";
import { Entry } from "@/components/entry";
import { Blueprint, CoinChart, Invitation, Sunrise, TinyComputer, WrittenField } from "@/components/illustrations";
import { NewTabLink } from "@/components/new-tab-link";
import { Project } from "@/components/project";

// Here rather than in the layout, so the 404 page does not claim to be the home page.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const links = {
  github: "https://github.com/AndreaCossio",
  linkedin: "https://www.linkedin.com/in/andreacossio/",
  email: "mailto:andreacossio96@outlook.com",
  cv: "/00_Andrea_Cossio_CV.pdf",
  source: "https://github.com/AndreaCossio/andreacossio",
};

/** The links at the top of the page. */
const elsewhere = [
  { icon: FaGithub, label: "GitHub", href: links.github },
  { icon: FaLinkedin, label: "LinkedIn", href: links.linkedin },
  { icon: LuMail, label: "Email", href: links.email },
  { icon: LuFileText, label: "CV", href: links.cv },
];

const container = "mx-auto max-w-5xl px-6";
const entryTitle = "text-xl font-bold";

/**
 * The whole site: a static page that goes from night (side projects) to day (work and studies), newest first, with the
 * years in a column on the left. All of its text is here. The CV is the formal version, so this page stays informal and
 * leaves exact dates, titles, and numbers to it.
 */
export default function Home() {
  return (
    <>
      <header className={`${container} flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-8`}>
        <div className="flex items-center gap-3">
          {/* A static import, so a missing photo fails the build and the served image is resized and cached for good. */}
          <Image
            alt=""
            className="aspect-square rounded-full object-cover"
            loading="eager"
            src={profilePhoto}
            width={44}
          />
          <p className="font-bold text-white">Andrea Cossio</p>
        </div>
        <nav aria-label="Elsewhere" className="flex gap-5">
          {elsewhere.map(({ icon: Icon, label, href }) => (
            <NewTabLink
              key={label}
              className="flex items-center gap-1.5 no-underline transition-colors hover:text-(--color-accent)"
              href={href}
            >
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </NewTabLink>
          ))}
        </nav>
      </header>

      <main>
        <section className={`${container} grid items-center gap-12 pt-14 pb-20 sm:pt-20 md:grid-cols-[1.1fr_1fr]`}>
          <div>
            <h1 className="text-4xl leading-[1.12] font-extrabold tracking-tight text-balance text-white sm:text-5xl">
              Hi, I&apos;m Andrea.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">
              I&apos;m a software engineer from Italy, living in Zurich since 2024. I work mostly with Appian, and in my
              spare time I build small things for myself and for friends.
            </p>
          </div>
          <div className="mx-auto w-full max-w-md">
            <TinyComputer />
          </div>
        </section>

        <section className={`${container} pb-16`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Side projects</h2>
          <div className="mt-10">
            <Entry when="2026">
              <p className="text-lg leading-relaxed">All of these are from this year, so the list is still short.</p>
              <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-2">
                <Project name="My wedding website" illustration={<Invitation />}>
                  Invitations, event details and RSVPs. Guests get a code instead of an account, so they can change
                  their answer later.
                </Project>
                <Project name="Giorgio's blog" illustration={<WrittenField />}>
                  My friend Giorgio writes essays about work, literature and simple living. I made{" "}
                  <NewTabLink className="text-(--color-accent)" href="https://catalanogiorgio.com">
                    the site
                  </NewTabLink>{" "}
                  and the editor behind it.
                </Project>
                <Project name="My homelab" illustration={<Blueprint />}>
                  My home server, kept as code: Terraform creates the machines, Ansible configures them and{" "}
                  <code className="text-(--color-accent)">make</code> ties it together. In theory I could rebuild it
                  from a blank disk.
                </Project>
                <Project name="Auphi" illustration={<CoinChart />}>
                  A personal finance tracker that only I use. It&apos;s still a work in progress, built with TanStack
                  Start, React, Convex and Bun.
                </Project>
              </div>
              <p className="mt-8 text-lg leading-relaxed">
                And a small Python bot that manages my fantasy cycling team.
              </p>
            </Entry>
          </div>
        </section>

        <Sunrise />

        <section className="bg-(--color-day) text-(--color-day-text)">
          <div className={`${container} pt-10 pb-16`}>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Work and studies</h2>
            <div className="mt-10 space-y-12 text-lg leading-relaxed">
              <Entry when="Since 2024">
                <h3 className={entryTitle}>LGT Capital Partners</h3>
                <p className="mt-2">
                  I build and maintain the firm&apos;s Appian apps with a small team. I&apos;m also writing a Python CLI
                  that pulls the code out of Appian, so it can be reviewed and edited with normal tools, AI agents
                  included, and pushed back.
                </p>
              </Entry>
              <Entry when="2024">
                <h3 className={entryTitle}>Davidoff</h3>
                <p className="mt-2">
                  I moved to Switzerland in January for this job. Still Appian, plus a few side quests: an integration
                  that registers cigars with the EU, and a plugin for encrypting files.
                </p>
              </Entry>
              <Entry when="2021–2024">
                <h3 className={entryTitle}>KPMG Italy</h3>
                <p className="mt-2">
                  Consulting, building Appian apps for clients: a platform for reimbursing medical expenses, and a risk
                  assessment tool for an Italian bank.
                </p>
              </Entry>
              <Entry when="2020–2022">
                <h3 className={entryTitle}>Università di Torino</h3>
                <p className="mt-2">
                  A second Master&apos;s, in design innovation and data-driven business transformation, while working at
                  KPMG. My thesis was about using natural language understanding to support anti-money laundering.
                </p>
              </Entry>
              <Entry when="2015–2020">
                <h3 className={entryTitle}>Politecnico di Torino</h3>
                <p className="mt-2">
                  A Bachelor&apos;s in Computer Engineering, then a Master&apos;s in the same field, focused on data
                  science. The Master&apos;s thesis was on extracting spatio-temporal sequences.
                </p>
              </Entry>
            </div>
            <p className="mt-16 max-w-2xl text-lg leading-relaxed">
              Outside work I play padel and cycle around Switzerland. The formal version of all this is in{" "}
              <NewTabLink className="text-(--color-day-accent)" href={links.cv}>
                my CV
              </NewTabLink>
              . If you&apos;d like to chat about homelabs, Appian or AI agents, feel free to{" "}
              <NewTabLink className="text-(--color-day-accent)" href={links.email}>
                send me an email
              </NewTabLink>
              .
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-(--color-day) text-(--color-day-text)">
        <p className={`${container} pb-10 text-sm`}>
          No cookies, no trackers.{" "}
          <NewTabLink className="text-(--color-day-accent)" href={links.source}>
            The source is on GitHub
          </NewTabLink>
          .
        </p>
      </footer>
    </>
  );
}
