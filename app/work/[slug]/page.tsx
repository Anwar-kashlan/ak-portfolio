import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/db";
import { hasCaseStudy, projectSlug } from "@/lib/slug";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { projects } = await getContent();
  return projects.filter(hasCaseStudy).map((p) => ({ slug: projectSlug(p) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects, settings } = await getContent();
  const p = projects.find((x) => projectSlug(x) === slug);
  if (!p) return {};
  const description = p.summary.length > 155 ? `${p.summary.slice(0, 155).replace(/\s+\S*$/, "")}…` : p.summary;
  return {
    title: p.title, // the layout adds " | Your Name"
    description,
    alternates: { canonical: `/work/${projectSlug(p)}` },
    openGraph: { type: "article", siteName: settings.name, title: `${p.title} | ${settings.name}`, description, url: `/work/${projectSlug(p)}`, ...(p.cover ? { images: [p.cover] } : {}) },
    twitter: { card: "summary_large_image", title: `${p.title} | ${settings.name}`, description, ...(p.cover ? { images: [p.cover] } : {}) },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const { projects, settings } = await getContent();
  const i = projects.findIndex((x) => projectSlug(x) === slug && hasCaseStudy(x));
  if (i < 0) notFound();
  const p = projects[i];
  const next = [...projects.slice(i + 1), ...projects.slice(0, i)].find(hasCaseStudy);
  const tags = p.tags.split(",").map((x) => x.trim()).filter(Boolean);
  const meta: [string, string | undefined][] = [["Role", p.role], ["Company", p.company], ["Timeline", p.timeline || p.year], ["Type", p.kind]];
  const sections: [string, string | undefined][] = [["Problem", p.problem], ["What I built", p.approach], ["Challenges", p.challenges], ["Result", p.result]];

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-16 px-6 py-10 sm:px-8">
      <nav className="flex items-center justify-between text-sm">
        <Link href="/#work" className="rounded-full border border-line px-4 py-1.5 transition-colors hover:border-acc">← All work</Link>
        <span className="font-mono text-muted">{settings.name}</span>
      </nav>
      <header className="flex flex-col gap-6">
        <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">{p.title}</h1>
        <p className="max-w-2xl text-xl leading-relaxed text-muted">{p.summary}</p>
        <dl className="mt-2 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
          {meta.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>)}
        </dl>
        {tags.length > 0 && <div className="flex flex-wrap gap-2">{tags.map((x) => <span key={x} className="rounded-full border border-line px-3 py-1 text-sm">{x}</span>)}</div>}
        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="w-fit rounded-xl bg-acc px-5 py-3 font-semibold text-on">Visit the project ↗</a>}
      </header>
      {p.cover && <Image src={p.cover} alt={`${p.title} screenshot`} width={1600} height={900} priority className="w-full rounded-3xl border border-line object-cover" />}
      {sections.filter(([, v]) => v).map(([h, v]) => (
        <section key={h} className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
          <h2 className="font-display text-2xl font-bold">{h}</h2>
          <p className="max-w-prose whitespace-pre-line text-lg leading-relaxed text-muted">{v}</p>
        </section>
      ))}
      {next && (
        <Link href={`/work/${projectSlug(next)}`} className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 transition-colors hover:text-acc">
          <span className="text-sm text-muted">Next project</span><span className="font-display text-2xl font-bold">{next.title} →</span>
        </Link>
      )}
    </main>
  );
}
