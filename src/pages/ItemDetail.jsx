import { useParams, Link } from 'react-router-dom';
import { items } from '../data/items';
import LinkedText from '../components/LinkedText';
import { slugify } from '../utils/slugify';

export default function ItemDetail() {
  const { slug } = useParams();
  const item = items.find(i => i.slug === slug);
  if (!item) return <div className="empty-state">Item not found</div>;

  return (
    <>
      <h1 className="page-title">{item.name}</h1>
      <div className="detail-section">
        <div className="info-row"><span className="info-label">Type</span><span className="info-value">{item.type || '—'}</span></div>
        {item.move && <div className="info-row"><span className="info-label">Move</span><span className="info-value"><LinkedText text={item.move} /></span></div>}
        {item.locations && <div className="info-row"><span className="info-label">Locations</span><span className="info-value">{item.locations}</span></div>}
        {item.notes && <div className="info-row"><span className="info-label">Notes</span><span className="info-value">{item.notes}</span></div>}
        {item.wildCommon.length > 0 && (
          <div className="info-row">
            <span className="info-label">Held (Common)</span>
            <span className="info-value">
              {item.wildCommon.map((s, i) => (
                <span key={i}>{i > 0 && ', '}<Link to={`/species/${slugify(s)}`}>{s}</Link></span>
              ))}
            </span>
          </div>
        )}
        {item.wildRare.length > 0 && (
          <div className="info-row">
            <span className="info-label">Held (Rare)</span>
            <span className="info-value">
              {item.wildRare.map((s, i) => (
                <span key={i}>{i > 0 && ', '}<Link to={`/species/${slugify(s)}`}>{s}</Link></span>
              ))}
            </span>
          </div>
        )}
      </div>
    </>
  );
}
