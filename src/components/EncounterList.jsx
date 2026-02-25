import { Link } from 'react-router-dom';
import { slugify } from '../utils/slugify';

const methodLabels = {
  land: 'Walking',
  rockSmash: 'Rock Smash / Headbutt',
  surf: 'Surfing',
  oldRod: 'Old Rod',
  goodRod: 'Good Rod',
  superRod: 'Super Rod',
};

export default function EncounterList({ encounters }) {
  if (!encounters || encounters.length === 0) return null;
  const methods = Object.keys(methodLabels);
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Method</th>
            <th>Species</th>
            <th>Rate</th>
            <th>Level</th>
          </tr>
        </thead>
        <tbody>
          {methods.map(method =>
            (encounters[method] || []).map((enc, i) => (
              <tr key={`${method}-${i}`}>
                {i === 0 && (
                  <td rowSpan={encounters[method].length}>{methodLabels[method]}</td>
                )}
                <td>
                  <Link to={`/species/${slugify(enc.species)}`}>{enc.species}</Link>
                </td>
                <td>{enc.rate}%</td>
                <td>
                  {enc.levelMin === enc.levelMax
                    ? enc.levelMin
                    : `${enc.levelMin}-${enc.levelMax}`}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
