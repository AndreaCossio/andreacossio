import type { Metadata } from "next";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { LuFileText, LuMail } from "react-icons/lu";
import profilePhoto from "@/assets/profile.jpg";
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

/**
 * The whole site: a static page that goes from night (the things I build) to day (the job). All of its text is here.
 * The CV is the formal version, so this page stays informal and leaves dates, titles, and numbers to it.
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
              Hi, I&apos;m Andrea. This page lives on a tiny computer in my home.
            </h1>
            <div className="mt-6 max-w-[34rem] space-y-4 text-lg leading-relaxed">
              <p>
                I&apos;m a software engineer in Zurich with more ideas than time to build them. The ones that make it
                end up on this little box.
              </p>
              <p>I like complex things made of as few moving parts as possible.</p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md">
            <TinyComputer />
          </div>
        </section>

        <section className={`${container} pb-16`}>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">By night, I build things</h2>
          <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
            <Project name="My own wedding, as a web app" illustration={<Invitation />}>
              Invitations, event details and RSVPs. Guests don&apos;t need an account, just a code that lets them change
              their mind later.
            </Project>
            <Project name="A blog from the countryside" illustration={<WrittenField />}>
              My friend Giorgio writes essays about work, literature and simple living. I built{" "}
              <NewTabLink className="text-(--color-accent)" href="https://catalanogiorgio.com">
                the site they live on
              </NewTabLink>
              , editor included.
            </Project>
            <Project name="The tiny computer itself" illustration={<Blueprint />}>
              My homelab is written down as code: Terraform creates the machines, Ansible sets them up and{" "}
              <code className="text-(--color-accent)">make</code> runs the show. If it ever dies, I can rebuild it from
              a blank disk.
            </Project>
            <Project name="Where did my money go?" illustration={<CoinChart />}>
              Auphi is a finance tracker for an audience of one: me. I&apos;m building it with TanStack Start, React,
              Convex and Bun.
            </Project>
          </div>
          <p className="mt-16 max-w-2xl text-lg leading-relaxed">
            There&apos;s also a Python bot that runs my fantasy cycling team.
          </p>
        </section>

        <Sunrise />

        <section className="bg-(--color-day) text-(--color-day-text)">
          <div className={`${container} pt-10 pb-16`}>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">By day, I do it for a living</h2>
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed">
              <p>
                I develop on Appian at LGT Capital Partners. Appian is a low-code platform that lives in the browser, so
                naturally I&apos;m building a Python CLI that gets the code out of there and lets AI agents pull it,
                review it and push it back.
              </p>
              <p>
                Before that came Davidoff, and KPMG in Italy. The serious version, with dates and bullet points, is in{" "}
                <NewTabLink className="text-(--color-day-accent)" href={links.cv}>
                  my CV
                </NewTabLink>
                .
              </p>
              <p>
                Away from the keyboard I play padel, or cycle up and down Switzerland. If you want to talk about
                homelabs, Appian or AI agents,{" "}
                <NewTabLink className="text-(--color-day-accent)" href={links.email}>
                  write to me
                </NewTabLink>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-(--color-day) text-(--color-day-text)">
        <p className={`${container} pb-10 text-sm`}>
          No cookies, no trackers, and{" "}
          <NewTabLink className="text-(--color-day-accent)" href={links.source}>
            the source is public
          </NewTabLink>
          .
        </p>
      </footer>
    </>
  );
}
