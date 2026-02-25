import { Link } from 'react-router-dom';
import { species } from '../data/species';
import DataTable from '../components/DataTable';
import TypeBadge from '../components/TypeBadge';

const columns = [
  { key: 'dexOrder', label: '#', render: v => v },
  { key: 'name', label: 'Name', render: (v, row) => <Link to={`/species/${row.slug}`}>{v}</Link> },
  { key: 'type1', label: 'Type', render: (v, row) => <><TypeBadge type={v} /> {row.type2 && <TypeBadge type={row.type2} />}</> },
  { key: 'bst', label: 'BST' },
  { key: 'hp', label: 'HP' },
  { key: 'attack', label: 'Atk' },
  { key: 'defense', label: 'Def' },
  { key: 'spAtk', label: 'SpA' },
  { key: 'spDef', label: 'SpD' },
  { key: 'speed', label: 'Spe' },
];

export default function SpeciesList() {
  return (
    <>
      <h1 className="page-title">Pokedex</h1>
      <DataTable
        columns={columns}
        data={species}
        searchKeys={['name', 'type1', 'type2']}
        initialSort={{ key: 'dexOrder', dir: 'asc' }}
      />
    </>
  );
}
