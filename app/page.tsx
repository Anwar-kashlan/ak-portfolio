import { getContent } from "@/lib/db";
import { hasCaseStudy, projectSlug } from "@/lib/slug";
import { siteDescription, siteUrl } from "@/lib/site";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Bento from "@/components/site/Bento";
import Work from "@/components/site/Work";
import Journey from "@/components/site/Journey";
import Contact from "@/components/site/Contact";
import type { Cmd } from "@/components/site/CommandPalette";

// Static page. The admin panel calls revalidateTag/revalidatePath, so edits go live in seconds.
export default async function Home() {
  const { settings, projects, experience, skills } = await getContent();

  const cmds: Cmd[] = [
    { id: "s-work", label: "Work", hint: "Section", href: "/#work", group: "Sections" },
    { id: "s-journey", label: "Journey", hint: "Section", href: "/#journey", group: "Sections" },
    { id: "s-contact", label: "Contact", hint: "Section", href: "/#contact", group: "Sections" },
    ...projects.map((p) => ({ id: `p-${p.id}`, label: p.title, hint: `Project · ${p.kind}`, href: hasCaseStudy(p) ? `/work/${projectSlug(p)}` : "/#work", group: "Projects" as const })),
    ...skills.map((k) => ({ id: `k-${k.id}`, label: k.name, hint: `Skill · ${k.level}`, href: "/#glance", group: "Skills" as const })),
    ...(settings.email ? [{ id: "l-mail", label: "Send an email", hint: settings.email, href: `mailto:${settings.email}`, group: "Links" as const }] : []),
    ...(settings.github ? [{ id: "l-gh", label: "GitHub", hint: "Link", href: settings.github, group: "Links" as const }] : []),
    ...(settings.linkedin ? [{ id: "l-in", label: "LinkedIn", hint: "Link", href: settings.linkedin, group: "Links" as const }] : []),
    ...(settings.cvUrl ? [{ id: "l-cv", label: "Download CV", hint: "Link", href: settings.cvUrl, group: "Links" as const }] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: settings.name, jobTitle: settings.role, url: siteUrl(),
    description: siteDescription(settings), image: settings.avatar || undefined,
    sameAs: [settings.github, settings.linkedin].filter(Boolean), knowsAbout: skills.map((k) => k.name),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-60 h-[760px] w-[760px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--acc)_22%,transparent),transparent_65%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-28 px-6 pb-24 sm:px-8">
          <Nav s={settings} cmds={cmds} />
          <Hero s={settings} featured={projects.find((p) => p.featured) ?? projects[0]} />
        </div>
      </div>
      <Marquee items={skills.map((k) => k.name)} />
      <main className="mx-auto flex max-w-6xl flex-col gap-28 px-6 py-28 sm:px-8">
        <Bento s={settings} projects={projects} skills={skills} />
        <Work projects={projects} />
        <Journey items={experience} />
        <Contact s={settings} />
      </main>
      <footer className="flex flex-wrap gap-x-6 gap-y-1 bg-acc px-6 py-2.5 font-mono text-xs font-semibold text-on sm:px-8">
        <span>main</span><span>{settings.role}</span><span>{settings.location}</span>
        <span className="ml-auto">{settings.openToWork ? "Open to work" : "Not looking right now"}<span className="cursor ml-1">▌</span></span>
      </footer>
    </>
  );
}
