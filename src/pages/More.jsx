import { Link } from 'react-router-dom';

const pages = [
  { to: '/move-tutors', title: 'Move Tutors', desc: 'Tutor move locations and costs' },
  { to: '/berries', title: 'Berries', desc: 'Berry locations and Apricorn ball crafting' },
  { to: '/gym-rematches', title: 'Gym Leader Rematches', desc: 'Where and when to rematch gym leaders' },
  { to: '/completion', title: 'Completion Requirements', desc: 'Trainer card stars and diploma' },
  { to: '/credits', title: 'Credits', desc: 'The team behind Heart & Soul' },
];

export default function More() {
  return (
    <>
      <h1 className="page-title">More</h1>
      <div className="card-grid">
        {pages.map(p => (
          <div className="card" key={p.to}>
            <Link to={p.to}>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
