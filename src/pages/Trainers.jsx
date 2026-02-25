import { useState, useMemo } from 'react';
import { trainerTeams } from '../data/trainerTeams';
import TrainerPokemonCard from '../components/TrainerPokemonCard';

export default function Trainers() {
  const types = useMemo(() => [...new Set(trainerTeams.map(t => t.type).filter(Boolean))], []);
  const [typeFilter, setTypeFilter] = useState('');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let result = trainerTeams;
    if (typeFilter) result = result.filter(t => t.type === typeFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.pokemon.some(p => p.species.toLowerCase().includes(q))
      );
    }
    return result;
  }, [typeFilter, search]);

  return (
    <>
      <h1 className="page-title">Trainer Teams</h1>
      <div className="filter-row">
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <input
          placeholder="Search trainer or Pokemon..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: '300px' }}
        />
      </div>
      {filtered.map((trainer, i) => (
        <div key={i} style={{ marginBottom: '2rem' }}>
          <h2>{trainer.name} {trainer.type && <span className="tag">{trainer.type}</span>}</h2>
          <div className="trainer-grid">
            {trainer.pokemon.map((p, j) => (
              <TrainerPokemonCard key={j} pokemon={p} />
            ))}
          </div>
        </div>
      ))}
      {filtered.length === 0 && <div className="empty-state">No trainers found</div>}
    </>
  );
}
