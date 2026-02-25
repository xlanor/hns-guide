import { completion } from '../data/completion';
import DataTable from '../components/DataTable';

const columns = [
  { key: 'category', label: 'Category' },
  { key: 'subcategory', label: 'Milestone' },
  { key: 'requirement', label: 'Requirement' },
];

export default function Completion() {
  return (
    <>
      <h1 className="page-title">Completion Requirements</h1>
      <DataTable columns={columns} data={completion} searchKeys={false} />
    </>
  );
}
