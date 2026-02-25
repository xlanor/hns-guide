import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { wildEncounters } from '../data/wildEncounters';
import EncounterList from '../components/EncounterList';

export default function WildEncounters() {
  const [params] = useSearchParams();
  const initialLoc = params.get('loc') || '';
  const locations = useMemo(() => [...new Set(wildEncounters.map(e => e.location).filter(Boolean))], []);
  const [selectedLoc, setSelectedLoc] = useState(initialLoc || locations[0] || '');
  const [selectedTime, setSelectedTime] = useState('Day');

  const locEncounters = useMemo(() =>
    wildEncounters.filter(e => e.location === selectedLoc)
  , [selectedLoc]);

  const timeEncounter = locEncounters.find(e => e.time === selectedTime) || locEncounters[0];
  const availableTimes = locEncounters.map(e => e.time).filter(Boolean);

  return (
    <>
      <h1 className="page-title">Wild Encounters</h1>
      <div className="filter-row">
        <select value={selectedLoc} onChange={e => setSelectedLoc(e.target.value)}>
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      {availableTimes.length > 1 && (
        <div className="time-tabs">
          {availableTimes.map(t => (
            <button
              key={t}
              className={`time-tab ${selectedTime === t ? 'active' : ''}`}
              onClick={() => setSelectedTime(t)}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      {timeEncounter ? (
        <EncounterList encounters={timeEncounter} />
      ) : (
        <div className="empty-state">No encounters found for this location</div>
      )}
    </>
  );
}
