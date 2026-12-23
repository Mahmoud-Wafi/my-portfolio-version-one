import Link from 'next/link';
import { contact } from '@/data/projects';

export default function SiteFooter() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="cols">
          <div>
            <div className="wordmark" style={{ fontSize: 19 }}>
              Mahmoud Wafi
            </div>
            <p style={{ fontSize: 13, color: '#6E767C', marginTop: 8, maxWidth: 250, lineHeight: 1.6 }}>
              Backend engineering and web systems. Alexandria, Egypt.
            </p>
          </div>
          <div>
            <h5>Site</h5>
            <ul>
              <li>
                <Link href="/work">Work</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/process">Process</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5>Elsewhere</h5>
            <ul>
              <li>
                <a href={contact.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  CV (PDF)
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="fine">
          <div>© {new Date().getFullYear()} Mahmoud Wafi</div>
          <div>Built with Next.js</div>
        </div>
      </div>
    </footer>
  );
}
