import { Link } from 'react-router-dom';
import { slugify } from '../utils/slugify';
import LinkedText from './LinkedText';

export default function TrainerPokemonCard({ pokemon }) {
  const { species, level, item, moves } = pokemon;
  const slug = slugify(species);
  return (
    <div className="trainer-card">
      <Link to={`/species/${slug}`} className="species-name">{species}</Link>
      <span className="level">Lv. {level}</span>
      {item && <span className="item-held">Held: <LinkedText text={item} /></span>}
      <ul className="move-list">
        {moves.map((m, i) => (
          <li key={i}><LinkedText text={m} exclude={species} /></li>
        ))}
      </ul>
    </div>
  );
}
