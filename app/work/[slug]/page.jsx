import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import ContactBand from '@/components/ContactBand';
import { allProjects, projectBySlug } from '@/data/projects';

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: 'Work — Mahmoud Wafi' };
  return {
    title: `${project.title} — Mahmoud Wafi`,
    description: project.description,
  };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const index = allProjects.findIndex((p) => p.slug === slug);
  const next = allProjects[(index + 1) % allProjects.length];
  const prev = allProjects[(index - 1 + allProjects.length) % allProjects.length];
  const isClient = project.kind === 'Client';

  return (
    <>
      <div className="case-head">
        <div className="wrap">
          <Reveal className="eyebrow">
            {isClient ? 'Client system' : 'Build'} · {project.subtitle || 'Case study'}
          </Reveal>
          <Reveal as="h1" delay={1}>
            {project.title}
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            {project.tagline || project.description}
          </Reveal>

          <Reveal className="case-meta" delay={3}>
            {(project.facts || [
              ['Type', 'Full-stack build'],
              ['Stack', project.stack.slice(0, 2).join(' · ')],
              ['Scores', project.metrics ? `${project.metrics.performance} / ${project.metrics.accessibility} / ${project.metrics.seo}` : 'Not measured'],
              ['Live', project.link ? 'Yes' : 'Internal build'],
            ]).map(([k, v]) => (
              <div key={k}>
                <b>{k}</b>
                <span>{v}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {project.image ? (
        <section style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <Reveal className="case-shot" delay={1}>
              <img src={project.image} alt={project.imageAlt || project.title} />
            </Reveal>
          </div>
        </section>
      ) : null}

      <section>
        <div className="wrap">
          <div className="case-body">
            <div>
              {(project.sections || [
                { heading: 'What it is', body: project.description },
                { heading: 'How it was built', body: project.detail || project.description },
              ]).map((s) => (
                <Reveal className="block" key={s.heading}>
                  <h2>{s.heading}</h2>
                  <p>{s.body}</p>
                </Reveal>
              ))}

              {project.link ? (
                <Reveal className="block" delay={1}>
                  <a className="btn-lg" href={project.link} target="_blank" rel="noopener noreferrer">
                    Visit the live site <span className="ar">→</span>
                  </a>
                </Reveal>
              ) : null}
            </div>

            <Reveal as="aside" className="aside" delay={2}>
              <h5>Stack</h5>
              <ul>
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {project.metrics ? (
                <>
                  <h5 style={{ marginTop: 26 }}>Lighthouse</h5>
                  <ul>
                    <li>Performance · {project.metrics.performance}</li>
                    <li>Accessibility · {project.metrics.accessibility}</li>
                    <li>SEO · {project.metrics.seo}</li>
                  </ul>
                </>
              ) : null}
            </Reveal>
          </div>

          <div className="case-nav">
            <Link href={`/work/${prev.slug}`}>← {prev.title}</Link>
            <Link href="/work">All work</Link>
            <Link href={`/work/${next.slug}`}>{next.title} →</Link>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
