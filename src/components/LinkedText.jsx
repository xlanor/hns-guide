import { Link } from 'react-router-dom';
import { crosslinks } from '../data/crosslinks';

const escaped = crosslinks.entities.map(e =>
  e.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
);
const pattern = new RegExp(`\\b(${escaped.join('|')})\\b`, 'g');

const lookup = {};
crosslinks.entities.forEach(e => {
  const key = e.name.toLowerCase();
  if (!lookup[key]) lookup[key] = e;
});

export default function LinkedText({ text, exclude }) {
  if (!text) return null;
  const parts = [];
  let last = 0;
  const str = String(text);
  let match;
  pattern.lastIndex = 0;
  while ((match = pattern.exec(str)) !== null) {
    if (match.index > last) parts.push(str.slice(last, match.index));
    const entity = lookup[match[0].toLowerCase()];
    if (entity && entity.name !== exclude) {
      parts.push(
        <Link key={match.index} to={`/${entity.type}/${entity.slug}`}>
          {match[0]}
        </Link>
      );
    } else {
      parts.push(match[0]);
    }
    last = pattern.lastIndex;
  }
  if (last < str.length) parts.push(str.slice(last));
  return <>{parts}</>;
}
