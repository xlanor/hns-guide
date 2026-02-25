import { Link } from 'react-router-dom';

const sections = [
  { to: '/species', title: 'Pokedex', desc: 'All 423 species with stats, types, and abilities' },
  { to: '/moves', title: 'Moves', desc: 'Complete move database with power, type, and effects' },
  { to: '/items', title: 'Items & TMs', desc: 'Items, TMs, HMs with locations and wild holders' },
  { to: '/wild-encounters', title: 'Wild Encounters', desc: 'Pokemon by location and time of day' },
  { to: '/trainers', title: 'Trainer Teams', desc: 'Gym Leaders, E4, Rival, and more' },
  { to: '/static-pokemon', title: 'Static Pokemon', desc: 'Trades, gifts, legendaries, and special encounters' },
  { to: '/evolutions', title: 'Evolutions & Breeding', desc: 'Evolution methods and baby Pokemon breeding' },
  { to: '/learnsets', title: 'Learnsets', desc: 'Level-up, TM, tutor, and egg moves per Pokemon' },
  { to: '/walkthrough', title: 'Walkthrough', desc: 'Full game walkthrough with encounters' },
  { to: '/faq', title: 'FAQ', desc: 'Frequently asked questions' },
  { to: '/move-tutors', title: 'Move Tutors', desc: 'Tutor locations and costs' },
  { to: '/berries', title: 'Berries', desc: 'Berry locations, functions, and Apricorn balls' },
  { to: '/gym-rematches', title: 'Gym Rematches', desc: 'Rematch locations and availability' },
  { to: '/completion', title: 'Completion', desc: 'Trainer card stars and diploma requirements' },
  { to: '/credits', title: 'Credits', desc: 'The team behind Heart & Soul' },
];

export default function Home() {
  return (
    <>
      <h1 className="page-title">Pokemon Heart &amp; Soul Guide</h1>
      <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
        Welcome to the comprehensive guide for Pokemon Heart &amp; Soul.
        Use the sections below to explore the game.
      </p>
      <div className="card-grid">
        {sections.map(s => (
          <div className="card" key={s.to}>
            <Link to={s.to}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
