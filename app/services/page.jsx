import Reveal from '@/components/Reveal';
import ContactBand from '@/components/ContactBand';

export const metadata = {
  title: 'Services — Mahmoud Wafi',
  description:
    'Backend and API development, data modelling, dashboards, Arabic RTL interfaces, performance work and handover.',
};

const services = [
  {
    title: 'Backend and APIs',
    body: 'The service layer a product sits on: Django or FastAPI, a REST API with real authentication, permissions and validation, background jobs where the request should not wait for them.',
    tags: ['Python', 'Django', 'DRF', 'FastAPI', 'Celery', 'Redis'],
  },
  {
    title: 'Data modelling',
    body: 'Schema design before the first endpoint is written. Getting the tables and the relationships right is what keeps a system cheap to change in year two.',
    tags: ['PostgreSQL', 'Schema design', 'Migrations', 'Indexes'],
  },
  {
    title: 'Dashboards and internal tools',
    body: 'The screens staff actually use: menus and prices, orders, stock, roles. Built for the person who opens them every day, not for a demo.',
    tags: ['React', 'Next.js', 'Role-based access', 'RTL'],
  },
  {
    title: 'Websites and interfaces',
    body: 'When the project needs one person to own it end to end, I build the interface too: marketing sites, menus, landing pages, all of it responsive and fast.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive'],
  },
  {
    title: 'Arabic and right-to-left builds',
    body: 'Both restaurant systems I run are Arabic-first. Right-to-left layout is not a translation layer bolted on at the end; it is the layout.',
    tags: ['RTL', 'Arabic UI', 'Bilingual'],
  },
  {
    title: 'Performance, deployment and handover',
    body: 'Deployed to your accounts on Vercel or Cloudflare, measured with Lighthouse, and documented. The handover includes a walkthrough for whoever runs it after me.',
    tags: ['Core Web Vitals', 'Vercel', 'Cloudflare', 'Docker', 'Docs'],
  },
];

export default function Services() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Reveal className="eyebrow">Services</Reveal>
          <Reveal as="h1" delay={1}>
            What I take on, and how far it goes.
          </Reveal>
          <Reveal as="p" delay={2}>
            Backend first, because that is the part that has to survive. The interface follows when the
            project needs one owner rather than a handoff between two people.
          </Reveal>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="svc-grid">
            {services.map((s, i) => (
              <Reveal className="svc" delay={i % 2} key={s.title}>
                <div className="eyebrow">{String(i + 1).padStart(2, '0')}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <ul>
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Reveal className="eyebrow">Engagements</Reveal>
              <Reveal as="h2" delay={1}>
                Three shapes of work.
              </Reveal>
            </div>
            <Reveal as="p" delay={2}>
              Most projects start as one of these. If yours does not fit any of them, say so and I will
              tell you honestly whether I am the right person.
            </Reveal>
          </div>
          <div className="steps">
            <Reveal className="step">
              <div className="num">Fixed scope</div>
              <h4>A defined build</h4>
              <p>
                You know what you need: a site, a menu system, an internal tool. Written scope, fixed
                price, delivered in stages.
              </p>
            </Reveal>
            <Reveal className="step" delay={1}>
              <div className="num">Ongoing</div>
              <h4>Monthly retainer</h4>
              <p>
                A system already in production that needs someone to keep it moving: fixes, new
                features, performance work.
              </p>
            </Reveal>
            <Reveal className="step" delay={2}>
              <div className="num">Short</div>
              <h4>Rescue and review</h4>
              <p>
                An existing codebase that has become hard to change. I read it, tell you what is
                actually wrong, and fix the parts that matter first.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
