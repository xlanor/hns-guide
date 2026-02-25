import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { staticPokemon } from '../data/staticPokemon';
import DataTable from '../components/DataTable';
import { slugify } from '../utils/slugify';

const columns = [
  { key: 'category', label: 'Category' },
  { key: 'species', label: 'Species', render: (v) => <Link to={`/species/${slugify(v)}`}>{v}</Link> },
  { key: 'level', label: 'Level', render: v => v || '—' },
  { key: 'tradeFor', label: 'Trade For', render: v => v ? <Link to={`/species/${slugify(v)}`}>{v}</Link> : '—' },
  { key: 'nickname', label: 'Nickname', render: v => v || '—' },
  { key: 'location', label: 'Location', render: v => v || '—' },
  { key: 'notes', label: 'Notes', render: v => v || '—' },
];

export default function StaticPokemon() {
  return (
    <>
      <h1 className="page-title">Static, Gift &amp; Trade Pokemon</h1>
      <DataTable
        columns={columns}
        data={staticPokemon}
        searchKeys={['category', 'species', 'location', 'notes']}
      />
    </>
  );
}
