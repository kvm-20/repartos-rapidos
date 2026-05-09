import Badge from '../../components/Badge';

const STEP_ICONS = { completado: '✓', en_curso: null, pendiente: null };

function TimelineItem({ item }) {
  const isActive  = item.estado === 'en_curso';
  const isDone    = item.estado === 'completado';
  const isPending = item.estado === 'pendiente';

  return (
    <div className="flex gap-4">
      {/* Dot */}
      <div className="flex flex-col items-center">
        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0
          ${isDone    ? 'bg-teal border-teal text-white'                      : ''}
          ${isActive  ? 'bg-white border-brand shadow-md shadow-brand/30'     : ''}
          ${isPending ? 'bg-slate-100 border-slate-200 text-slate-400'        : ''}
        `}>
          {isDone  && '✓'}
          {isActive && <span className="w-3 h-3 bg-brand rounded-full tl-ring-anim" />}
        </div>
        <div className="w-px flex-1 bg-slate-200 mt-1 mb-1" />
      </div>
      {/* Content */}
      <div className="pb-5">
        <div className="flex items-center gap-2 flex-wrap">
          {isActive && (
            <span className="px-2 py-0.5 bg-brand-bg text-brand text-[10px] font-bold rounded-full uppercase tracking-wide">
              En curso
            </span>
          )}
          <span className={`text-sm font-semibold ${isPending ? 'text-slate-400' : 'text-slate-700'}`}>
            {item.descripcion}
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-0.5">{item.hora} · {item.lugar}</p>
      </div>
    </div>
  );
}

export default function EstadoPaquete({ paquete, repartidor }) {
  return (
    <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-xs text-slate-400 mb-1">Número de guía</p>
            <p className="font-mono text-xl font-bold text-slate-800">{paquete.guia}</p>
          </div>
          <Badge estado={paquete.estado} />
        </div>

        {/* Route */}
        <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wide mb-0.5">Remitente</p>
            <p className="text-sm font-bold text-slate-700">{paquete.remitente.nombre}</p>
            <p className="text-xs text-slate-400">{paquete.remitente.direccion}</p>
          </div>
          <div className="text-2xl text-slate-300">⟶</div>
          <div className="flex-1 text-right">
            <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wide mb-0.5">Destinatario</p>
            <p className="text-sm font-bold text-slate-700">{paquete.destinatario.nombre}</p>
            <p className="text-xs text-slate-400">{paquete.destinatario.direccion}</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="p-6">
        <h3 className="text-sm font-bold text-slate-700 mb-4">📍 Historial del envío</h3>
        <div className="relative">
          {(paquete.historial || []).map((item, i) => (
            <TimelineItem key={i} item={item} />
          ))}
        </div>
      </div>

      {/* Repartidor info */}
      {repartidor && (
        <div className="mx-6 mb-6 p-4 bg-slate-50 rounded-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-brand-bg text-brand-dark font-bold text-sm flex items-center justify-center relative">
            {repartidor.iniciales}
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-teal rounded-full border-2 border-white" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 uppercase font-semibold">Tu repartidor</p>
            <p className="text-sm font-bold text-slate-700">{repartidor.nombre}</p>
            <p className="text-xs text-slate-400">{repartidor.vehiculo} · Placa {repartidor.placa} · ★ {repartidor.calificacion}</p>
          </div>
          <div className="flex flex-col gap-2">
            <button className="px-3 py-1.5 bg-brand text-white text-xs font-semibold rounded-lg hover:bg-brand-dark transition-colors">
              📞 Contactar
            </button>
            <button className="px-3 py-1.5 border border-slate-200 text-xs font-semibold rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
              Reportar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
