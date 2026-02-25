import { berries } from '../data/berries';
import DataTable from '../components/DataTable';

const columns = [
  { key: 'name', label: 'Berry' },
  { key: 'function', label: 'Function' },
  { key: 'location', label: 'Location' },
  { key: 'ball', label: 'Apricorn Ball' },
  { key: 'ballEffectiveness', label: 'Ball Effectiveness', render: v => v || '—' },
];

export default function Berries() {
  return (
    <>
      <h1 className="page-title">Berries</h1>
      <DataTable columns={columns} data={berries} searchKeys={['name', 'function', 'location']} />
    </>
  );
}
