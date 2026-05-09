export default function MetricCard({ label, value, sub, subType = 'muted', icon }) {
  const subColors = {
    up:     'text-teal text-xs',
    warn:   'text-danger text-xs',
    muted:  'text-slate-400 text-xs',
  };
  return (
    <div className="bg-white rounded-xl p-5 shadow-card border border-slate-100 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">{label}</span>
        {icon && <span className="text-lg">{icon}</span>}
      </div>
      <div className="text-3xl font-bold text-slate-800">{value}</div>
      {sub && <div className={subColors[subType]}>{sub}</div>}
    </div>
  );
}
