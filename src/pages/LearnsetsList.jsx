import { Link } from 'react-router-dom';
import { learnsets } from '../data/learnsets';
import DataTable from '../components/DataTable';

const columns = [
  { key: 'pokemon', label: 'Pokemon', render: (v, row) => <Link to={`/learnsets/${row.slug}`}>{v}</Link> },
  { key: 'levelUp', label: 'Level-Up', render: v => v.length, sortable: true },
  { key: 'tmHm', label: 'TM/HM', render: v => v.length, sortable: true },
  { key: 'tutor', label: 'Tutor', render: v => v.length, sortable: true },
  { key: 'egg', label: 'Egg', render: v => v.length, sortable: true },
];

export default function LearnsetsList() {
  return (
    <>
      <h1 className="page-title">Learnsets</h1>
      <DataTable
        columns={columns}
        data={learnsets}
        searchKeys={['pokemon']}
        initialSort={{ key: 'pokemon', dir: 'asc' }}
      />
    </>
  );
}
