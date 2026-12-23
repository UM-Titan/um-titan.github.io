import type { FundingStat, Grant } from '../types';
import { SectionHeader } from './SectionHeader';

interface Props {
  stats: FundingStat[];
  grants: Grant[];
  sponsors: string[];
}

export function Funding({ stats, grants, sponsors }: Props) {
  return (
    <section id="funding" className="section section--tint">
      <div className="container">
        <SectionHeader title="Funding & sponsors" />
        <dl className="funding-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
        <div className="funding-grid">
          <div>
            <h4 className="eyebrow">Selected projects</h4>
            <ul className="grants">
              {grants.map((g) => (
                <li key={g.title}>
                  <span className="grants__years">{g.years}</span>
                  <div>
                    <strong>{g.title}</strong>
                    <span className="muted">
                      {g.sponsor} · {g.amount} · {g.role}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="eyebrow">Sponsors</h4>
            <ul className="list-rows">
              {sponsors.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
