import { useParams, Link } from 'react-router-dom';
import { moves } from '../data/moves';
import { learnsets } from '../data/learnsets';
import TypeBadge from '../components/TypeBadge';

export default function MoveDetail() {
  const { slug } = useParams();
  const move = moves.find(m => m.slug === slug);
  if (!move) return <div className="empty-state">Move not found</div>;

  const learners = learnsets.filter(ls => {
    const allMoves = [
      ...ls.levelUp.map(m => m.move),
      ...ls.tmHm,
      ...ls.tutor,
      ...ls.egg,
    ];
    return allMoves.some(m => m.toLowerCase() === move.name.toLowerCase());
  });

  return (
    <>
      <h1 className="page-title">{move.name} <TypeBadge type={move.type} /></h1>
      <div className="detail-grid">
        <div className="detail-section">
          <h3>Details</h3>
          <div className="info-row"><span className="info-label">Category</span><span className="info-value">{move.category}</span></div>
          <div className="info-row"><span className="info-label">Power</span><span className="info-value">{move.power || '—'}</span></div>
          <div className="info-row"><span className="info-label">Accuracy</span><span className="info-value">{move.accuracy || '—'}</span></div>
          <div className="info-row"><span className="info-label">PP</span><span className="info-value">{move.pp}</span></div>
          <div className="info-row"><span className="info-label">Effect</span><span className="info-value">{move.effect}</span></div>
          <div className="info-row"><span className="info-label">Target</span><span className="info-value">{move.target}</span></div>
          <div className="info-row"><span className="info-label">Priority</span><span className="info-value">{move.priority}</span></div>
          {move.secondaryChance > 0 && <div className="info-row"><span className="info-label">Effect Chance</span><span className="info-value">{move.secondaryChance}%</span></div>}
          {move.flags && <div className="info-row"><span className="info-label">Flags</span><span className="info-value">{move.flags}</span></div>}
        </div>
        <div className="detail-section">
          <h3>Learned By ({learners.length})</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {learners.map(l => (
              <div key={l.slug} style={{ padding: '0.2rem 0' }}>
                <Link to={`/species/${l.slug}`}>{l.pokemon}</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
