import Reveal from '@/components/Reveal';
import { contact } from '@/data/projects';

export const metadata = {
  title: 'Contact — Mahmoud Wafi',
  description:
    'Email, phone and location for Mahmoud Wafi, backend engineer in Alexandria, Egypt. Replies within one working day.',
};

export default function Contact() {
  return (
    <>
      <div className="page-head" style={{ borderBottom: 0, paddingBottom: 0 }}>
        <div className="wrap">
          <Reveal className="eyebrow">Contact</Reveal>
        </div>
      </div>

      <div className="wrap">
        <div className="contact-page">
          <div>
            <Reveal as="h1" delay={1}>
              Tell me what the business needs.
            </Reveal>
            <Reveal as="p" className="lede" delay={2}>
              I read every message myself and reply within one working day, with how I would approach
              it and what it would take. If it is not something I should be doing, I will say that
              instead of quoting for it.
            </Reveal>

            <Reveal className="contact-list" delay={3}>
              <a href={`mailto:${contact.email}`}>
                <span>Email</span>
                {contact.email}
              </a>
              <a href={`tel:${contact.phoneHref}`}>
                <span>Phone</span>
                {contact.phone}
              </a>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                <span>GitHub</span>
                github.com/Mahmoud-Wafi
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                <span>LinkedIn</span>
                linkedin.com/in/mahmoudwafi
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <span>CV</span>
                resume.pdf
              </a>
              <div>
                <span>Location</span>
                {contact.location} · {contact.tz}
              </div>
            </Reveal>
          </div>

          <Reveal className="brief" delay={2}>
            <h4>A useful first message</h4>
            <ul>
              <li>
                <b>1</b> What the business does
              </li>
              <li>
                <b>2</b> What the system should do that it does not do today
              </li>
              <li>
                <b>3</b> Who will use it, and how often
              </li>
              <li>
                <b>4</b> Any real deadline
              </li>
              <li>
                <b>5</b> What already exists
              </li>
            </ul>
            <a className="btn-lg" href={`mailto:${contact.email}`} style={{ marginTop: 22, width: '100%', justifyContent: 'center' }}>
              Send an email <span className="ar">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </>
  );
}
