import { credits } from '../data/credits';

export default function Credits() {
  return (
    <>
      <h1 className="page-title">Credits</h1>
      {credits.map((c, i) => (
        <div key={i} style={{ marginBottom: '1.5rem' }}>
          <h3>{c.role}</h3>
          <div style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            {c.names.map((n, j) => <div key={j}>{n}</div>)}
          </div>
        </div>
      ))}
    </>
  );
}
