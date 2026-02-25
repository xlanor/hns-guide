import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { items } from '../data/items';
import DataTable from '../components/DataTable';
import LinkedText from '../components/LinkedText';
import { slugify } from '../utils/slugify';

export default function Items() {
  const [typeFilter, setTypeFilter] = useState('');
  const types = useMemo(() => [...new Set(items.map(i => i.type).filter(Boolean))].sort(), []);

  const filtered = useMemo(() =>
    typeFilter ? items.filter(i => i.type === typeFilter) : items
  , [typeFilter]);

  const columns = [
    { key: 'name', label: 'Item', render: (v, row) => <Link to={`/items/${row.slug}`}>{v}</Link> },
    { key: 'type', label: 'Type' },
    { key: 'move', label: 'Move', render: v => v ? <LinkedText text={v} /> : '—' },
    { key: 'locations', label: 'Locations', render: v => v || '—' },
  ];

  return (
    <>
      <h1 className="page-title">Items, TMs &amp; HMs</h1>
      <div className="filter-row">
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <DataTable columns={columns} data={filtered} searchKeys={['name', 'type', 'move', 'locations']} />
    </>
  );
}
