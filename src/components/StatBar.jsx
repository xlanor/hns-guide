const colors = ['#ff5555','#ff8844','#ffcc33','#77dd77','#55bbff','#cc77ff'];
const labels = ['HP','Atk','Def','SpA','SpD','Spe'];
const keys = ['hp','attack','defense','spAtk','spDef','speed'];

export default function StatBar({ stats }) {
  return (
    <div>
      {keys.map((k, i) => (
        <div className="stat-bar-wrap" key={k}>
          <span className="stat-label">{labels[i]}</span>
          <span className="stat-value">{stats[k]}</span>
          <div className="stat-bar">
            <div
              className="stat-bar-fill"
              style={{ width: `${Math.min((stats[k] / 255) * 100, 100)}%`, background: colors[i] }}
            />
          </div>
        </div>
      ))}
      <div className="stat-bar-wrap">
        <span className="stat-label">BST</span>
        <span className="stat-value">{stats.bst}</span>
        <div className="stat-bar">
          <div
            className="stat-bar-fill"
            style={{ width: `${Math.min((stats.bst / 720) * 100, 100)}%`, background: '#ccc' }}
          />
        </div>
      </div>
    </div>
  );
}
