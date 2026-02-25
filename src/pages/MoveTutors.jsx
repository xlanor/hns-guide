import { moveTutors } from '../data/moveTutors';
import DataTable from '../components/DataTable';
import LinkedText from '../components/LinkedText';

const columns = [
  { key: 'move', label: 'Move', render: v => <LinkedText text={v} /> },
  { key: 'location', label: 'Location' },
  { key: 'cost', label: 'Cost', render: v => v != null ? String(v) : '—' },
];

export default function MoveTutors() {
  return (
    <>
      <h1 className="page-title">Move Tutors</h1>
      <DataTable columns={columns} data={moveTutors} searchKeys={['move', 'location']} />
    </>
  );
}
