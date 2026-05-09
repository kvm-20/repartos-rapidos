const STATUS_MAP = {
  'En bodega':  { cls: 'bg-amber-100 text-amber-700 border border-amber-200',  dot: 'bg-amber-500'  },
  'En ruta':    { cls: 'bg-brand-bg text-brand-dark border border-brand/20',   dot: 'bg-brand'       },
  'Entregado':  { cls: 'bg-teal-bg text-teal border border-teal/20',           dot: 'bg-teal'        },
  'Incidencia': { cls: 'bg-danger-bg text-danger border border-danger/20',     dot: 'bg-danger'      },
};

export default function Badge({ estado }) {
  const { cls, dot } = STATUS_MAP[estado] || STATUS_MAP['En bodega'];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {estado}
    </span>
  );
}
