import { Link } from 'react-router-dom';
import { evolutions } from '../data/evolutions';
import { breeding } from '../data/breeding';
import DataTable from '../components/DataTable';
import { slugify } from '../utils/slugify';

const evoColumns = [
  { key: 'from', label: 'From', render: v => <Link to={`/species/${slugify(v)}`}>{v}</Link> },
  { key: 'to', label: 'To', render: v => v ? <Link to={`/species/${slugify(v)}`}>{v}</Link> : '—' },
  { key: 'method', label: 'Method' },
  { key: 'requirement', label: 'Requirement', render: v => v != null ? String(v) : '—' },
  { key: 'extraConditions', label: 'Conditions', render: v => v || '—' },
];

const breedColumns = [
  { key: 'baby', label: 'Baby', render: v => <Link to={`/species/${slugify(v)}`}>{v}</Link> },
  { key: 'parents', label: 'Parents' },
  { key: 'requirement', label: 'Requirement' },
  { key: 'notes', label: 'Notes', render: v => v || '—' },
];

export default function Evolutions() {
  return (
    <>
      <h1 className="page-title">Evolutions</h1>
      <DataTable
        columns={evoColumns}
        data={evolutions}
        searchKeys={['from', 'to', 'method', 'requirement']}
        initialSort={{ key: 'from', dir: 'asc' }}
      />
      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Baby Pokemon Breeding</h2>
      <DataTable
        columns={breedColumns}
        data={breeding}
        searchKeys={['baby', 'parents']}
      />
    </>
  );
}
