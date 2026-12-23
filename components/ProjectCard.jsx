import Link from 'next/link';
import Reveal from './Reveal';

export default function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal as="article" className="card" delay={delay}>
      <Link href={`/work/${project.slug}`} className="card-link" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="shot">
          <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" />
          <div className="badge">{project.kind || 'Build'}</div>
        </div>
        <div className="bd">
          <h3>{project.title}</h3>
          <p>{project.tagline || project.description}</p>
          <div className="tags">
            {project.stack.slice(0, 3).map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="go">
            Read the case study <span className="ar">→</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
