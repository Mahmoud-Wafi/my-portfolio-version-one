import Reveal from './Reveal';
import { contact } from '@/data/projects';

export default function ContactBand() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="grid">
          <div>
            <Reveal className="eyebrow">Contact</Reveal>
            <Reveal as="h2" delay={1}>
              Have a system that needs building properly?
            </Reveal>
            <Reveal as="p" delay={2}>
              Tell me what the business needs and I will reply with how I would approach it, in plain
              terms, within one working day.
            </Reveal>
            <Reveal delay={3}>
              <a className="btn-lg" href={`mailto:${contact.email}`}>
                {contact.email} <span className="ar">→</span>
              </a>
            </Reveal>
          </div>
          <Reveal className="facts" delay={2}>
            <div>
              <b>Email</b>
              {contact.email}
            </div>
            <div>
              <b>Phone</b>
              {contact.phone}
            </div>
            <div>
              <b>Location</b>
              {contact.location} ({contact.tz})
            </div>
            <div>
              <b>Response</b>
              Within one working day
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
