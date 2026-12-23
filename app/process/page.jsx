import Reveal from '@/components/Reveal';
import ContactBand from '@/components/ContactBand';

export const metadata = {
  title: 'Process — Mahmoud Wafi',
  description:
    'How an engagement runs: written scope, a working version early on a real URL, then launch and handover.',
};

const steps = [
  {
    n: '01',
    title: 'Scope in writing',
    body: 'You describe the business need in your own words. I read it, ask the questions that change the estimate, and reply with what I would build first, what it costs, and what I am deliberately leaving out of version one.',
    out: 'A short written scope with a price and a first delivery date. No code has been written yet.',
  },
  {
    n: '02',
    title: 'Build in stages',
    body: 'The data model comes first, then the API, then the screens. A working version lands early on a real URL you can click, so the feedback is about the thing itself rather than a document describing it.',
    out: 'A staging URL you can open, and a short note each week on what moved and what is next.',
  },
  {
    n: '03',
    title: 'Launch',
    body: 'The system goes to production on accounts you own: your Vercel, your Cloudflare, your database. Domains, environment variables and backups are set up and checked before anyone is told to use it.',
    out: 'The live system, on your accounts, with the DNS and environment settled.',
  },
  {
    n: '04',
    title: 'Handover',
    body: 'Documentation for the codebase, and a walkthrough of the dashboards with whoever will run them day to day. The point of the handover is that you do not need to call me to change a price on a menu.',
    out: 'A repository you can hand to another developer, and staff who can operate the system.',
  },
];

const needs = [
  'What the business does, and who uses the system',
  'The one job the system has to do well',
  'Any deadline that is real, and why',
  'What already exists, if anything',
  'Who will maintain it after launch',
];

export default function Process() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Reveal className="eyebrow">Process</Reveal>
          <Reveal as="h1" delay={1}>
            A short process with nothing hidden in it.
          </Reveal>
          <Reveal as="p" delay={2}>
            Every engagement runs the same four stages. You always know what is being built next, what
            it costs, and what you will be able to click at the end of it.
          </Reveal>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="timeline">
            {steps.map((s, i) => (
              <Reveal className="tl" delay={i % 3} key={s.n}>
                <div className="n">{s.n}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
                <div className="out">
                  <b>You get</b>
                  {s.out}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Reveal className="eyebrow">Before we start</Reveal>
              <Reveal as="h2" delay={1}>
                What helps me answer well.
              </Reveal>
            </div>
            <Reveal as="p" delay={2}>
              A first message does not need any of this to be complete. It just makes the reply more
              useful.
            </Reveal>
          </div>
          <div className="cap-grid">
            <Reveal className="cap">
              <h4>Tell me</h4>
              <ul>
                {needs.slice(0, 3).map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="cap" delay={1}>
              <h4>Also useful</h4>
              <ul>
                {needs.slice(3).map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="cap" delay={2}>
              <h4>What you get back</h4>
              <ul>
                <li>An approach, in plain terms</li>
                <li>A price and a date</li>
                <li>An honest no, if I am not the right fit</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
