import { Link } from 'react-router-dom';
import { moves } from '../data/moves';
import DataTable from '../components/DataTable';
import TypeBadge from '../components/TypeBadge';

const columns = [
  { key: 'name', label: 'Move', render: (v, row) => <Link to={`/moves/${row.slug}`}>{v}</Link> },
  { key: 'type', label: 'Type', render: v => <TypeBadge type={v} /> },
  { key: 'category', label: 'Cat' },
  { key: 'power', label: 'Pow', render: v => v || '—' },
  { key: 'accuracy', label: 'Acc', render: v => v || '—' },
  { key: 'pp', label: 'PP' },
  { key: 'effect', label: 'Effect' },
];

export default function MovesList() {
  return (
    <>
      <h1 className="page-title">Moves</h1>
      <DataTable
        columns={columns}
        data={moves}
        searchKeys={['name', 'type', 'category', 'effect']}
        initialSort={{ key: 'name', dir: 'asc' }}
      />
    </>
  );
}
