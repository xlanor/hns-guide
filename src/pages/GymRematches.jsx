import { gymRematches } from '../data/gymRematches';
import DataTable from '../components/DataTable';

const columns = [
  { key: 'leader', label: 'Leader' },
  { key: 'location', label: 'Location' },
  { key: 'when', label: 'When' },
];

export default function GymRematches() {
  return (
    <>
      <h1 className="page-title">Gym Leader Rematches</h1>
      <DataTable columns={columns} data={gymRematches} searchKeys={['leader', 'location']} />
    </>
  );
}
