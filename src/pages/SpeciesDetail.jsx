import { useParams, Link } from 'react-router-dom';
import { species } from '../data/species';
import { learnsets } from '../data/learnsets';
import { evolutions } from '../data/evolutions';
import { wildEncounters } from '../data/wildEncounters';
import TypeBadge from '../components/TypeBadge';
import StatBar from '../components/StatBar';
import LinkedText from '../components/LinkedText';
import { slugify } from '../utils/slugify';

export default function SpeciesDetail() {
  const { slug } = useParams();
  const mon = species.find(s => s.slug === slug);
  if (!mon) return <div className="empty-state">Species not found</div>;

  const ls = learnsets.find(l => l.slug === slug);
  const evosFrom = evolutions.filter(e => e.from === mon.name);
  const evosTo = evolutions.filter(e => e.to === mon.name);

  const locations = [];
  wildEncounters.forEach(enc => {
    const methods = ['land', 'rockSmash', 'surf', 'oldRod', 'goodRod', 'superRod'];
    methods.forEach(m => {
      (enc[m] || []).forEach(e => {
        if (e.species === mon.name) {
          locations.push({ location: enc.location, time: enc.time, method: m, rate: e.rate, levelMin: e.levelMin, levelMax: e.levelMax });
        }
      });
    });
  });

  return (
    <>
      <h1 className="page-title">
        #{mon.dexOrder} {mon.name} <TypeBadge type={mon.type1} /> {mon.type2 && <TypeBadge type={mon.type2} />}
      </h1>

      <div className="detail-grid">
        <div className="detail-section">
          <h3>Base Stats</h3>
          <StatBar stats={mon} />
        </div>

        <div className="detail-section">
          <h3>Info</h3>
          <div className="info-row"><span className="info-label">Catch Rate</span><span className="info-value">{mon.catchRate}</span></div>
          <div className="info-row"><span className="info-label">EXP Yield</span><span className="info-value">{mon.expYield}</span></div>
          <div className="info-row"><span className="info-label">Gender</span><span className="info-value">{mon.gender}</span></div>
          <div className="info-row"><span className="info-label">Growth Rate</span><span className="info-value">{mon.growthRate}</span></div>
          <div className="info-row"><span className="info-label">Egg Groups</span><span className="info-value">{[mon.eggGroup1, mon.eggGroup2].filter(Boolean).join(', ')}</span></div>
          <div className="info-row"><span className="info-label">Egg Cycles</span><span className="info-value">{mon.eggCycles}</span></div>
          <div className="info-row"><span className="info-label">Abilities</span><span className="info-value">{[mon.ability1, mon.ability2].filter(Boolean).join(', ')}</span></div>
          <div className="info-row"><span className="info-label">EV Yield</span><span className="info-value">
            {[mon.evHp && `${mon.evHp} HP`, mon.evAtk && `${mon.evAtk} Atk`, mon.evDef && `${mon.evDef} Def`, mon.evSpA && `${mon.evSpA} SpA`, mon.evSpD && `${mon.evSpD} SpD`, mon.evSpe && `${mon.evSpe} Spe`].filter(Boolean).join(', ') || 'None'}
          </span></div>
          {mon.itemCommon && <div className="info-row"><span className="info-label">Held (Common)</span><span className="info-value"><LinkedText text={mon.itemCommon} exclude={mon.name} /></span></div>}
          {mon.itemRare && <div className="info-row"><span className="info-label">Held (Rare)</span><span className="info-value"><LinkedText text={mon.itemRare} exclude={mon.name} /></span></div>}
        </div>
      </div>

      {(evosFrom.length > 0 || evosTo.length > 0) && (
        <div className="detail-section" style={{ marginTop: '1rem' }}>
          <h3>Evolution</h3>
          {evosTo.map((e, i) => (
            <p key={`to-${i}`}>
              Evolves from <Link to={`/species/${slugify(e.from)}`}>{e.from}</Link>
              {' '}({e.method}{e.requirement ? ` — ${e.requirement}` : ''})
            </p>
          ))}
          {evosFrom.map((e, i) => (
            <p key={`from-${i}`}>
              Evolves into <Link to={`/species/${slugify(e.to)}`}>{e.to}</Link>
              {' '}({e.method}{e.requirement ? ` — ${e.requirement}` : ''})
            </p>
          ))}
        </div>
      )}

      {locations.length > 0 && (
        <div className="detail-section" style={{ marginTop: '1rem' }}>
          <h3>Wild Locations</h3>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Location</th><th>Time</th><th>Method</th><th>Rate</th><th>Level</th></tr></thead>
              <tbody>
                {locations.map((l, i) => (
                  <tr key={i}>
                    <td><Link to={`/wild-encounters?loc=${encodeURIComponent(l.location)}`}>{l.location}</Link></td>
                    <td>{l.time}</td>
                    <td>{l.method}</td>
                    <td>{l.rate}%</td>
                    <td>{l.levelMin === l.levelMax ? l.levelMin : `${l.levelMin}-${l.levelMax}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {ls && (
        <>
          {ls.levelUp.length > 0 && (
            <div className="detail-section" style={{ marginTop: '1rem' }}>
              <h3>Level-Up Moves</h3>
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Lv</th><th>Move</th></tr></thead>
                  <tbody>
                    {ls.levelUp.map((m, i) => (
                      <tr key={i}><td>{m.level}</td><td><LinkedText text={m.move} exclude={mon.name} /></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {ls.tmHm.length > 0 && (
            <div className="detail-section" style={{ marginTop: '1rem' }}>
              <h3>TM/HM Moves</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                {ls.tmHm.map((m, i) => (
                  <span className="tag" key={i}><LinkedText text={m} exclude={mon.name} /></span>
                ))}
              </div>
            </div>
          )}
          {ls.tutor.length > 0 && (
            <div className="detail-section" style={{ marginTop: '1rem' }}>
              <h3>Tutor Moves</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                {ls.tutor.map((m, i) => (
                  <span className="tag" key={i}><LinkedText text={m} exclude={mon.name} /></span>
                ))}
              </div>
            </div>
          )}
          {ls.egg.length > 0 && (
            <div className="detail-section" style={{ marginTop: '1rem' }}>
              <h3>Egg Moves</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                {ls.egg.map((m, i) => (
                  <span className="tag" key={i}><LinkedText text={m} exclude={mon.name} /></span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
