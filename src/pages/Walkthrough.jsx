import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { walkthrough } from '../data/walkthrough';
import EncounterList from '../components/EncounterList';
import LinkedText from '../components/LinkedText';
import TrainerPokemonCard from '../components/TrainerPokemonCard';

export function WalkthroughIndex() {
  return (
    <>
      <h1 className="page-title">Walkthrough</h1>
      <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
        Full walkthrough of Pokemon Heart &amp; Soul. Click a section to read.
      </p>
      <ul className="toc-list">
        {walkthrough.sections.map((s, i) => (
          <li key={i}>
            <Link to={`/walkthrough/${s.slug}`}>{s.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function WalkthroughSection() {
  const { slug } = useParams();
  const idx = walkthrough.sections.findIndex(s => s.slug === slug);
  const section = walkthrough.sections[idx];
  if (!section) return <div className="empty-state">Section not found</div>;

  const prev = idx > 0 ? walkthrough.sections[idx - 1] : null;
  const next = idx < walkthrough.sections.length - 1 ? walkthrough.sections[idx + 1] : null;
  const [selectedEnc, setSelectedEnc] = useState(0);
  const currentEnc = section.encounters[selectedEnc] || section.encounters[0];

  return (
    <>
      <div className="wt-section">
        <h2>{section.title}</h2>

        {section.encounters.length > 0 && (
          <div className="encounter-section">
            <h3>Encounters</h3>
            {section.encounters.length > 1 && (
              <div className="time-tabs">
                {section.encounters.map((e, i) => (
                  <button
                    key={i}
                    className={`time-tab ${selectedEnc === i ? 'active' : ''}`}
                    onClick={() => setSelectedEnc(i)}
                  >
                    {e.label || `Area ${i + 1}`}
                  </button>
                ))}
              </div>
            )}
            {section.encounters.length === 1 && section.encounters[0].label && (
              <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                {section.encounters[0].label}
              </p>
            )}
            {currentEnc && <EncounterList encounters={currentEnc} />}
          </div>
        )}

        {section.paragraphs.map((p, i) => (
          <p key={i}><LinkedText text={p} /></p>
        ))}

        {section.battles.length > 0 && (
          <div className="encounter-section">
            <h3>Trainer Battles</h3>
            {section.battles.map((b, i) => (
              <div key={i} style={{ marginBottom: '1rem' }}>
                <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{b.label}</h4>
                <div className="trainer-grid">
                  {b.pokemon.map((p, j) => (
                    <TrainerPokemonCard key={j} pokemon={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
        {prev ? <Link to={`/walkthrough/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next ? <Link to={`/walkthrough/${next.slug}`}>{next.title} →</Link> : <span />}
      </div>
    </>
  );
}
