import { useState } from 'react';
import Badge from '../../components/Badge';
import { useApp } from '../../context/AppContext';
import { API } from '../../services/api';

function timeSince(dateString) {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  if (seconds < 60) return 'hace unos seg.';
  const min = Math.floor(seconds / 60);
  if (min < 60) return `hace ${min} min`;
  return `hace ${Math.floor(min / 60)} h`;
}

// ── Modal Asignar Repartidor ───────────────
function ModalAsignar({ paquete, repartidores, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl2 shadow-modal p-7 w-[420px] max-w-full">
        <h3 className="text-base font-bold text-slate-800 mb-1">Asignar Repartidor</h3>
        <p className="text-xs text-slate-400 mb-5">Guía: {paquete.guia} · Destino: {paquete.destinatario.direccion}</p>
        <div className="flex flex-col gap-2 mb-5">
          {repartidores.map(rep => (
            <button key={rep.id} onClick={() => onConfirm(rep)}
              className="flex items-center gap-3 px-4 py-3 border border-slate-200 rounded-xl hover:border-brand/60 hover:bg-brand-bg/30 transition-all text-left">
              <div className="w-9 h-9 rounded-full bg-brand/20 text-brand-dark text-sm font-bold flex items-center justify-center">
                {rep.iniciales}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-slate-700">{rep.nombre}</div>
                <div className="text-xs text-slate-400">{rep.vehiculo} · {rep.placa} · ★ {rep.calificacion}</div>
              </div>
              <span className="text-xs text-brand font-medium">Seleccionar →</span>
            </button>
          ))}
        </div>
        <div className="flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Modal Cambiar Estado ───────────────────
function ModalEstado({ paquete, onClose, onConfirm }) {
  const ESTADOS = [
    { label: '📦 En bodega',  value: 'En bodega'  },
    { label: '🛵 En ruta',    value: 'En ruta',   cls: 'text-brand-dark' },
    { label: '✅ Entregado',  value: 'Entregado', cls: 'text-teal'       },
    { label: '⚠️ Incidencia', value: 'Incidencia',cls: 'text-danger'     },
  ];
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl2 shadow-modal p-7 w-[380px] max-w-full">
        <h3 className="text-base font-bold text-slate-800 mb-1">Actualizar Estado</h3>
        <p className="text-xs text-slate-400 mb-5">Guía: {paquete.guia} · Estado actual: {paquete.estado}</p>
        <div className="flex flex-col gap-2 mb-5">
          {ESTADOS.map(e => (
            <button key={e.value} onClick={() => onConfirm(e.value)}
              className={`text-left px-4 py-2.5 border border-slate-200 rounded-lg hover:border-brand/50 hover:bg-brand-bg/20 text-sm font-medium transition-all ${e.cls||'text-slate-700'}`}>
              {e.label}
            </button>
          ))}
        </div>
        <div className="flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Tabla principal ────────────────────────
export default function PaquetesTable({ maxRows }) {
  const { paquetes, repartidores, updatePaquete, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('todos');
  const [modalAsignar, setModalAsignar] = useState(null); // paquete
  const [modalEstado, setModalEstado]   = useState(null); // paquete

  const FILTROS = ['todos','En ruta','En bodega','Entregado','Incidencia'];

  let visible = paquetes
    .filter(p => filter === 'todos' || p.estado === filter)
    .filter(p => !search || p.guia.toLowerCase().includes(search.toLowerCase()) || p.destinatario.nombre.toLowerCase().includes(search.toLowerCase()));
  if (maxRows) visible = visible.slice(0, maxRows);

  const handleAsignar = async (rep) => {
    const p = modalAsignar;
    const nuevoHistorial = [...p.historial, {
      paso: p.historial.length + 1,
      descripcion: `Asignado a ${rep.nombre}`,
      hora: new Date().toLocaleTimeString(),
      lugar: `${rep.vehiculo} · ${rep.placa}`,
      estado: 'completado',
    }];
    await updatePaquete(p.id, { estado: 'En ruta', repartidorId: rep.id, historial: nuevoHistorial });
    setModalAsignar(null);
    showToast(`✅ Paquete asignado a ${rep.nombre}`);
  };

  const handleEstado = async (nuevoEstado) => {
    const p = modalEstado;
    const nuevoHistorial = [...p.historial, {
      paso: p.historial.length + 1,
      descripcion: `Estado actualizado: ${nuevoEstado}`,
      hora: new Date().toLocaleTimeString(),
      lugar: 'Admin Panel',
      estado: nuevoEstado === 'Incidencia' ? 'en_curso' : 'completado',
    }];
    await updatePaquete(p.id, { estado: nuevoEstado, historial: nuevoHistorial });
    setModalEstado(null);
    showToast(`✅ Estado actualizado a: ${nuevoEstado}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-card border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800">Envíos recientes</h2>
            <p className="text-xs text-slate-400">{paquetes.length} registros en total</p>
          </div>
          <button className="px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            ↓ Exportar
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
          <input
            id="search-paquetes"
            type="text"
            placeholder="Buscar por guía o destinatario..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {FILTROS.map(f => (
            <button key={f} id={`filter-${f}`} onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border
                ${filter === f
                  ? 'bg-brand text-white border-brand'
                  : 'bg-white text-slate-500 border-slate-200 hover:border-brand/40'
                } ${f === 'Incidencia' && filter !== f ? 'text-danger' : ''}`}>
              {f === 'todos' ? 'Todos' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left">
              {['N° Guía','Destinatario','Origen → Destino','Repartidor','Estado','Acciones'].map(h => (
                <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.length === 0 && (
              <tr><td colSpan={6} className="text-center py-10 text-slate-400 text-sm">No se encontraron paquetes</td></tr>
            )}
            {visible.map(p => {
              const rep = repartidores.find(r => r.id === p.repartidorId);
              const isBorderRed = p.estado === 'Incidencia';
              return (
                <tr key={p.id} className={`hover:bg-slate-50/70 transition-colors ${isBorderRed ? 'border-l-2 border-l-danger' : ''}`}>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="font-mono text-xs font-bold text-brand">{p.guia}</div>
                    <div className="text-[11px] text-slate-400">{timeSince(p.fechaCreacion)}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-brand-bg text-brand-dark text-xs font-bold flex items-center justify-center">
                        {p.destinatario.nombre.substring(0,2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-700 text-xs">{p.destinatario.nombre}</div>
                        <div className="text-[11px] text-slate-400">{p.destinatario.telefono}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                    <span>{p.remitente.direccion.split(',')[0]}</span>
                    <span className="text-slate-300 mx-1">→</span>
                    <span className="font-semibold text-slate-700">{p.destinatario.direccion.split(',')[0]}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {rep ? (
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-teal-bg text-teal text-xs font-bold flex items-center justify-center">
                          {rep.iniciales}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-700">{rep.nombre}</div>
                          <div className="text-[11px] text-slate-400">{rep.vehiculo} · {rep.placa}</div>
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Sin asignar</span>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge estado={p.estado} />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex gap-2">
                      <button id={`btn-asignar-${p.id}`} onClick={() => setModalAsignar(p)}
                        className="px-2.5 py-1 text-xs font-semibold bg-brand-bg text-brand rounded-lg hover:bg-brand hover:text-white transition-all">
                        Asignar
                      </button>
                      <button id={`btn-estado-${p.id}`} onClick={() => setModalEstado(p)}
                        className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all">
                        Estado
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modales */}
      {modalAsignar && (
        <ModalAsignar
          paquete={modalAsignar}
          repartidores={repartidores}
          onClose={() => setModalAsignar(null)}
          onConfirm={handleAsignar}
        />
      )}
      {modalEstado && (
        <ModalEstado
          paquete={modalEstado}
          onClose={() => setModalEstado(null)}
          onConfirm={handleEstado}
        />
      )}
    </div>
  );
}
