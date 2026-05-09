import { useLocation, useNavigate } from 'react-router-dom';

const BREADCRUMBS = {
  'dashboard':    'Dashboard',
  'nuevo-envio':  'Nuevo Envío',
  'paquetes':     'Paquetes',
  'repartidores': 'Repartidores',
  'reportes':     'Reportes',
  'mis-pedidos':  'Mis Pedidos',
};

export default function Topbar() {
  const location = useLocation();
  const segment = location.pathname.split('/').pop();
  const label = BREADCRUMBS[segment] || 'Panel';

  return (
    <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-6 flex-shrink-0 shadow-sm">
      <nav className="text-sm text-slate-400 flex items-center gap-1">
        <span>Inicio</span>
        <span>/</span>
        <span>Envíos</span>
        <span>/</span>
        <span className="text-slate-700 font-semibold">{label}</span>
      </nav>
      <div className="flex items-center gap-3">
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors text-slate-500">
          🔔
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-brand/20 text-brand-dark text-xs font-bold flex items-center justify-center">
          AD
        </div>
      </div>
    </header>
  );
}
