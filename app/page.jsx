import Link from 'next/link';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import TechStrip from '@/components/TechStrip';
import ProjectCard from '@/components/ProjectCard';
import ContactBand from '@/components/ContactBand';
import { clientSystems, stats, contact } from '@/data/projects';

export const metadata = {
  title: 'Mahmoud Wafi — Backend systems and websites, built to last',
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="grid">
            <div>
              <div className="eyebrow rise">Backend engineering &amp; web systems</div>
              <h1 className="rise d1">Backend systems and websites, built to last.</h1>
              <p className="lead rise d2">
                I design and build the part of a product that has to keep working: data models, APIs,
                dashboards and the sites in front of them. Python, Django and FastAPI, deployed and
                handed over documented.
              </p>
              <div className="hero-cta rise d3">
                <Link className="btn-lg" href="/work">
                  View selected work <span className="ar">→</span>
                </Link>
                <Link className="btn-line" href="/contact">
                  Start a project
                </Link>
              </div>
              <div className="meta-inline rise d4">
                <div>
                  <b>14</b> projects delivered
                </div>
                <div>
                  <b>2</b> live restaurant systems
                </div>
                <div>
                  <b>3</b> client systems live
                </div>
              </div>
            </div>

            <div className="rise d2">
              <div className="stage">
                <a className="frame" href="https://sidigroup.site/" target="_blank" rel="noopener noreferrer">
                  <div className="bar">
                    <i />
                    <i />
                    <i />
                    <div className="url">sidigroup.site</div>
                  </div>
                  <img src="/sidi.png" alt="Sidi Group corporate site" />
                  <div className="cap">
                    <div>
                      <div className="t">Sidi Group — corporate site</div>
                      <div className="s">Live client work · Next.js, TypeScript</div>
                    </div>
                    <div className="pill">98 · 98 · 100</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="stats">
            {stats.map((s, i) => (
              <Reveal className="stat" delay={i} key={s.label}>
                <div className="n">
                  <CountUp to={s.to} />
                  {s.suffix ? <small>{s.suffix}</small> : null}
                </div>
                <div className="l">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TechStrip />

      <section className="profile">
        <div className="wrap">
          <div className="grid">
            <div>
              <Reveal className="eyebrow">Profile</Reveal>
              <Reveal as="h2" delay={1}>
                A backend engineer who finishes the front end too.
              </Reveal>
              <Reveal as="p" delay={2}>
                Most of my work is the unglamorous half: schema design, permissions, query performance,
                the dashboard the staff actually open at 7pm on a Friday. I take the project from an
                empty repository to a deployed system, then document it so the handover is not a phone
                call every week.
              </Reveal>
              <Reveal as="p" delay={3}>
                Trained at ITI, working freelance since 2025, based in Alexandria and available for
                contract work across time zones.
              </Reveal>
              <Reveal className="links" delay={4}>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={{ borderBottom: '1px solid var(--ink)', color: 'var(--ink)', paddingBottom: 2 }}>
                  Download CV
                </a>
                <a href={contact.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </Reveal>
              <Reveal className="recent" delay={5}>
                <div className="eyebrow" style={{ marginBottom: 10 }}>
                  Recent client work
                </div>
                {clientSystems.map((c) => (
                  <Link className="row2" href={`/work/${c.slug}`} key={c.slug}>
                    <b>{c.title}</b>
                    <span>{c.subtitle}</span>
                  </Link>
                ))}
              </Reveal>
            </div>

            <Reveal className="dossier" delay={2}>
              <div className="head">
                <div className="eyebrow" style={{ color: '#14181B' }}>
                  Profile
                </div>
                <div className="status">Open to work</div>
              </div>
              <div className="photo">
                <img src="/profile.jpg" alt="Mahmoud Wafi" width="720" height="900" />
              </div>
              <div>
                <div className="row">
                  <div className="k">Based in</div>
                  <div className="v">Alexandria, Egypt</div>
                </div>
                <div className="row">
                  <div className="k">Focus</div>
                  <div className="v">Python · Django · FastAPI</div>
                </div>
                <div className="row">
                  <div className="k">Also</div>
                  <div className="v">React · Next.js · PostgreSQL</div>
                </div>
                <div className="row">
                  <div className="k">Engagements</div>
                  <div className="v">Freelance &amp; contract</div>
                </div>
                <div className="row">
                  <div className="k">Languages</div>
                  <div className="v">Arabic (native) · English</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Reveal className="eyebrow">Selected work</Reveal>
              <Reveal as="h2" delay={1}>
                Systems in production, not screenshots of ideas.
              </Reveal>
            </div>
            <Reveal as="p" delay={2}>
              Three projects that are live right now and that I still maintain. Each one is a full
              build: database, API, dashboards, deployment.
            </Reveal>
          </div>

          <div className="cards">
            {clientSystems.map((p, i) => (
              <ProjectCard key={p.slug} project={p} delay={i} />
            ))}
          </div>

          <Reveal className="more-row" delay={2}>
            <div>Plus 11 more — APIs, internal tools and coursework builds.</div>
            <Link href="/work">See the full index →</Link>
          </Reveal>
        </div>
      </section>

      <section id="capabilities" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Reveal className="eyebrow">Capabilities</Reveal>
              <Reveal as="h2" delay={1}>
                Where I sit in the stack.
              </Reveal>
            </div>
            <Reveal as="p" delay={2}>
              Backend first. I go up to the interface when the project needs one person to own it end
              to end.
            </Reveal>
          </div>
          <div className="cap-grid">
            <Reveal className="cap">
              <h4>Backend &amp; APIs</h4>
              <ul>
                <li>
                  Python <span>primary</span>
                </li>
                <li>Django &amp; DRF</li>
                <li>FastAPI</li>
                <li>REST design &amp; auth</li>
                <li>Celery &amp; Redis</li>
              </ul>
            </Reveal>
            <Reveal className="cap" delay={1}>
              <h4>Data &amp; infrastructure</h4>
              <ul>
                <li>
                  PostgreSQL <span>primary</span>
                </li>
                <li>Schema &amp; query design</li>
                <li>MongoDB</li>
                <li>Docker</li>
                <li>Cloudflare &amp; Vercel</li>
              </ul>
            </Reveal>
            <Reveal className="cap" delay={2}>
              <h4>Interface &amp; delivery</h4>
              <ul>
                <li>React &amp; Next.js</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>RTL / Arabic UI</li>
                <li>Core Web Vitals</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="process" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Reveal className="eyebrow">Process</Reveal>
              <Reveal as="h2" delay={1}>
                How an engagement runs.
              </Reveal>
            </div>
            <Reveal as="p" delay={2}>
              Short written scope before any code. A working version you can click early. A handover
              you can operate without me.
            </Reveal>
          </div>
          <div className="steps">
            <Reveal className="step">
              <div className="num">Step 01</div>
              <h4>Scope in writing</h4>
              <p>
                You describe the business need. I reply with what I would build first, what it costs
                and what I am deliberately leaving out.
              </p>
            </Reveal>
            <Reveal className="step" delay={1}>
              <div className="num">Step 02</div>
              <h4>Build in stages</h4>
              <p>
                A working version lands early on a real URL. You can change direction before the
                details are locked in.
              </p>
            </Reveal>
            <Reveal className="step" delay={2}>
              <div className="num">Step 03</div>
              <h4>Launch &amp; hand over</h4>
              <p>
                Deployed to your accounts, with documentation and a walkthrough of the dashboards for
                whoever runs them.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
