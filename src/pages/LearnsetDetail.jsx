import { useParams, Link } from 'react-router-dom';
import { learnsets } from '../data/learnsets';
import LinkedText from '../components/LinkedText';

export default function LearnsetDetail() {
  const { slug } = useParams();
  const ls = learnsets.find(l => l.slug === slug);
  if (!ls) return <div className="empty-state">Learnset not found</div>;

  return (
    <>
      <h1 className="page-title">
        <Link to={`/species/${ls.slug}`}>{ls.pokemon}</Link> — Learnset
      </h1>

      <div className="detail-grid">
        {ls.levelUp.length > 0 && (
          <div className="detail-section">
            <h3>Level-Up Moves</h3>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Lv</th><th>Move</th></tr></thead>
                <tbody>
                  {ls.levelUp.map((m, i) => (
                    <tr key={i}><td>{m.level}</td><td><LinkedText text={m.move} exclude={ls.pokemon} /></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {ls.tmHm.length > 0 && (
          <div className="detail-section">
            <h3>TM/HM Moves ({ls.tmHm.length})</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
              {ls.tmHm.map((m, i) => <span className="tag" key={i}><LinkedText text={m} exclude={ls.pokemon} /></span>)}
            </div>
          </div>
        )}
        {ls.tutor.length > 0 && (
          <div className="detail-section">
            <h3>Tutor Moves ({ls.tutor.length})</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
              {ls.tutor.map((m, i) => <span className="tag" key={i}><LinkedText text={m} exclude={ls.pokemon} /></span>)}
            </div>
          </div>
        )}
        {ls.egg.length > 0 && (
          <div className="detail-section">
            <h3>Egg Moves ({ls.egg.length})</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
              {ls.egg.map((m, i) => <span className="tag" key={i}><LinkedText text={m} exclude={ls.pokemon} /></span>)}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
