import { tech } from '@/data/projects';

export default function TechStrip() {
  const row = [...tech, ...tech];
  return (
    <div className="strip" aria-hidden="true">
      <div className="track">
        {row.map((t, i) => (
          <span key={`${t}-${i}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}
