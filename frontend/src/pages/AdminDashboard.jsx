import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import MetricCard from '../components/MetricCard';
import PaquetesTable from '../features/admin/PaquetesTable';
import PaqueteForm from '../features/admin/PaqueteForm';
import MapaRepartidores from '../components/MapaRepartidores';
import MisPedidosView from '../features/cliente/MisPedidosView';
import { useApp } from '../context/AppContext';

// ── Dashboard view ─────────────────────────
function DashboardView() {
  const { paquetes } = useApp();
  const hoy       = paquetes.filter(p => new Date(p.fechaCreacion).toDateString() === new Date().toDateString()).length;
  const enRuta    = paquetes.filter(p => p.estado === 'En ruta').length;
  const entregados= paquetes.filter(p => p.estado === 'Entregado').length;
  const incidencias= paquetes.filter(p => p.estado === 'Incidencia').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Panel de control</h1>
          <p className="text-sm text-slate-400">Resumen operativo en tiempo real</p>
        </div>
        <a href="/admin/nuevo-envio"
          className="px-4 py-2 bg-brand text-white text-sm font-semibold rounded-xl hover:bg-brand-dark transition-colors shadow-sm">
          + Nuevo envío
        </a>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-4 gap-4">
        <MetricCard label="Hoy enviados"  value={hoy}         sub="↑ 12% vs ayer"       subType="up"   icon="📦" />
        <MetricCard label="En ruta"       value={enRuta}      sub="activos ahora"        subType="muted" icon="🛵" />
        <MetricCard label="Entregados"    value={entregados}  sub="este mes"             subType="muted" icon="✅" />
        <MetricCard label="Incidencias"   value={incidencias} sub="requieren atención"   subType="warn"  icon="⚠️" />
      </div>

      {/* Tabla + Mapa */}
      <div className="grid grid-cols-[1fr_360px] gap-6 items-start">
        <PaquetesTable maxRows={5} />
        <div className="bg-white rounded-xl shadow-card border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800">🗺️ Flota en tiempo real</h3>
            <p className="text-xs text-slate-400">Ubicaciones de repartidores activos</p>
          </div>
          <MapaRepartidores height="360px" />
          <div className="p-3 flex gap-4 flex-wrap">
            {[{i:'JP',c:'#534AB7',n:'Juan Pérez'},{i:'CM',c:'#1D9E75',n:'Carlos Mora'},{i:'LP',c:'#D85A30',n:'Luis Parra'}].map(r=>(
              <span key={r.i} className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full" style={{background:r.c}} />
                {r.n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Paquetes view ──────────────────────────
function PaquetesView() {
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Todos los Paquetes</h1>
          <p className="text-sm text-slate-400">Gestiona el estado y asignación de envíos</p>
        </div>
        <a href="/admin/nuevo-envio"
          className="px-4 py-2 bg-brand text-white text-sm font-semibold rounded-xl hover:bg-brand-dark transition-colors shadow-sm">
          + Nuevo envío
        </a>
      </div>
      <PaquetesTable />
    </div>
  );
}

// ── Repartidores view ──────────────────────
function RepartidoresView() {
  const { repartidores } = useApp();
  const colores = { green: 'bg-teal-bg text-teal', teal: 'bg-teal-bg text-teal', purple: 'bg-brand-bg text-brand-dark' };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold text-slate-800">Flota de Repartidores</h1>
      <div className="bg-white rounded-xl shadow-card border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-800">📍 Ubicaciones en tiempo real</h3>
        </div>
        <MapaRepartidores height="320px" />
      </div>
      <div className="grid grid-cols-3 gap-4">
        {repartidores.map(rep => (
          <div key={rep.id} className="bg-white rounded-xl shadow-card border border-slate-100 p-5 flex flex-col items-center text-center">
            <div className={`w-16 h-16 rounded-full ${colores[rep.color]||'bg-brand-bg text-brand-dark'} text-xl font-bold flex items-center justify-center mb-3 relative`}>
              {rep.iniciales}
              <span className="absolute bottom-1 right-1 w-3 h-3 bg-teal rounded-full border-2 border-white" />
            </div>
            <div className="font-bold text-slate-800 text-sm">{rep.nombre}</div>
            <div className="text-xs text-slate-400 mb-4">{rep.vehiculo} · {rep.placa}</div>
            <div className="flex gap-6 border-t border-slate-100 pt-3 w-full justify-around">
              <div>
                <div className="text-xs text-slate-400">Calificación</div>
                <div className="font-bold text-sm text-slate-700">★ {rep.calificacion}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Entregas</div>
                <div className="font-bold text-sm text-slate-700">{rep.entregas}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Reportes view ──────────────────────────
function ReportesView() {
  const { paquetes, repartidores } = useApp();
  const total      = paquetes.length;
  const entregados = paquetes.filter(p => p.estado === 'Entregado').length;
  const enRuta     = paquetes.filter(p => p.estado === 'En ruta').length;
  const bodega     = paquetes.filter(p => p.estado === 'En bodega').length;
  const incidencias= paquetes.filter(p => p.estado === 'Incidencia').length;
  const tasa       = total > 0 ? Math.round((entregados / total) * 100) : 0;

  const stats = [
    { label: 'Total envíos', val: total,       cls: 'bg-brand-bg text-brand-dark' },
    { label: 'Tasa entrega', val: `${tasa}%`,  cls: 'bg-teal-bg text-teal' },
    { label: 'En proceso',   val: enRuta+bodega,cls: 'bg-amber-100 text-amber-700' },
    { label: 'Incidencias',  val: incidencias, cls: 'bg-danger-bg text-danger' },
  ];

  const bars = [
    ['En bodega', bodega,     '#D97706'],
    ['En ruta',   enRuta,     '#534AB7'],
    ['Entregado', entregados, '#1D9E75'],
    ['Incidencia',incidencias,'#E24B4A'],
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold text-slate-800">Reportes Operativos</h1>
      <div className="bg-white rounded-xl shadow-card border border-slate-100 p-6 space-y-6">
        <h2 className="text-base font-bold text-slate-800">Resumen General</h2>

        <div className="grid grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label} className={`${s.cls} rounded-xl p-4 text-center`}>
              <div className="text-3xl font-bold">{s.val}</div>
              <div className="text-xs opacity-70 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Distribución por estado</h3>
            <div className="space-y-3">
              {bars.map(([label, val, color]) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-24 text-xs text-slate-600">{label}</div>
                  <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${total > 0 ? Math.round(val/total*100) : 0}%`, background: color }} />
                  </div>
                  <div className="text-xs font-bold text-slate-700 w-5 text-right">{val}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Flota activa</h3>
            <div className="space-y-2">
              {repartidores.map(r => (
                <div key={r.id} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                  <div className="w-8 h-8 rounded-full bg-brand-bg text-brand-dark text-xs font-bold flex items-center justify-center">
                    {r.iniciales}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-700">{r.nombre}</div>
                    <div className="text-xs text-slate-400">{r.vehiculo} · {r.placa}</div>
                  </div>
                  <div className="text-xs font-bold text-teal">★ {r.calificacion}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-xs text-brand-dark bg-brand-bg rounded-xl p-3">
          📊 Reporte generado el {new Date().toLocaleString()} · Datos desde localStorage
        </div>
      </div>
    </div>
  );
}

// ── Admin Dashboard (layout) ───────────────
export default function AdminDashboard() {
  const { currentUser } = useApp();
  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            {isAdmin ? (
              <>
                <Route path="dashboard"    element={<DashboardView />} />
                <Route path="nuevo-envio"  element={<PaqueteForm />} />
                <Route path="paquetes"     element={<PaquetesView />} />
                <Route path="repartidores" element={<RepartidoresView />} />
                <Route path="reportes"     element={<ReportesView />} />
                <Route path="*"            element={<Navigate to="dashboard" replace />} />
              </>
            ) : (
              <>
                <Route path="mis-pedidos"  element={<MisPedidosView />} />
                <Route path="*"            element={<Navigate to="mis-pedidos" replace />} />
              </>
            )}
          </Routes>
        </main>
      </div>
    </div>
  );
}
