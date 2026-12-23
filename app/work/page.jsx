import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';
import ContactBand from '@/components/ContactBand';
import { clientSystems, builds } from '@/data/projects';

export const metadata = {
  title: 'Work — Mahmoud Wafi',
  description:
    'Client systems and backend builds: corporate sites, restaurant menu systems, APIs, dashboards and full-stack platforms.',
};

export default function WorkIndex() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Reveal className="eyebrow">Work</Reveal>
          <Reveal as="h1" delay={1}>
            Fourteen builds. Three of them in front of real customers.
          </Reveal>
          <Reveal as="p" delay={2}>
            The client systems come first because they carry the most constraint: real users, real
            content, real deadlines. Everything below them is the work that built the toolkit.
          </Reveal>
        </div>
      </div>

      <section style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Reveal className="eyebrow">Client systems</Reveal>
              <Reveal as="h2" delay={1}>
                Live, maintained, in production.
              </Reveal>
            </div>
            <Reveal as="p" delay={2}>
              Each one is a full build: data model, API, interface, deployment, handover.
            </Reveal>
          </div>
          <div className="cards">
            {clientSystems.map((p, i) => (
              <ProjectCard key={p.slug} project={p} delay={i} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Reveal className="eyebrow">Other builds</Reveal>
              <Reveal as="h2" delay={1}>
                APIs, internal tools and full-stack platforms.
              </Reveal>
            </div>
            <Reveal as="p" delay={2}>
              Work from the last two years. Every one of these is a real codebase with a database
              behind it, not a tutorial clone.
            </Reveal>
          </div>

          <div className="rows">
            {builds.map((p, i) => (
              <Reveal as="article" className="row" delay={(i % 3) + 1} key={p.slug}>
                <div className="idx">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>
                    <Link href={`/work/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p>{p.description}</p>
                </div>
                <div className="stk">{p.stack.slice(0, 3).join(' · ')}</div>
                <div className="score">
                  {p.metrics ? (
                    <>
                      <b>{p.metrics.performance}</b> / {p.metrics.accessibility} / {p.metrics.seo}
                    </>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="more-row" delay={2}>
            <div>Lighthouse scores shown where they were measured: performance / accessibility / SEO.</div>
            <Link href="/contact">Start a project →</Link>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
