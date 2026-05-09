import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/admin/dashboard',    label: 'Dashboard',      icon: '📊', adminOnly: true  },
  { to: '/admin/nuevo-envio',  label: 'Nuevo Envío',    icon: '📦', adminOnly: true  },
  { to: '/admin/paquetes',     label: 'Paquetes',       icon: '🗃️', adminOnly: true  },
  { to: '/admin/repartidores', label: 'Repartidores',   icon: '🛵', adminOnly: true  },
  { to: '/admin/reportes',     label: 'Reportes',       icon: '📈', adminOnly: true  },
  { to: '/admin/mis-pedidos',  label: 'Mis Pedidos',    icon: '📬', adminOnly: false },
];

export default function Sidebar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const isAdmin = currentUser?.role === 'admin';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const items = NAV_ITEMS.filter(i => isAdmin ? i.adminOnly : !i.adminOnly);

  return (
    <aside className="w-60 min-h-screen bg-[#1a1a2e] flex flex-col py-6 flex-shrink-0 sidebar-scroll overflow-y-auto">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 mb-8">
        <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center text-white font-bold text-lg shadow">
          R
        </div>
        <div>
          <div className="text-white font-bold text-sm leading-tight">Repartos</div>
          <div className="text-slate-400 text-xs">Rápidos SAS</div>
        </div>
      </div>

      {/* Section label */}
      <p className="px-5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2">
        Menú principal
      </p>

      {/* Nav items */}
      <nav className="flex flex-col gap-1 px-3 flex-1">
        {items.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
               ${isActive
                 ? 'bg-brand text-white shadow-sm'
                 : 'text-slate-400 hover:text-white hover:bg-white/5'
               }`
            }
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 pt-4 border-t border-white/10 mt-4">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-brand/30 text-brand-light flex items-center justify-center text-xs font-bold">
            {currentUser?.nombre?.substring(0, 2).toUpperCase() || 'AD'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-xs font-semibold truncate">{currentUser?.nombre}</div>
            <div className="text-slate-500 text-[11px]">{isAdmin ? 'Administrador' : 'Cliente'}</div>
          </div>
          <button
            onClick={handleLogout}
            title="Cerrar sesión"
            className="text-slate-500 hover:text-white transition-colors text-base"
          >
            🚪
          </button>
        </div>
      </div>
    </aside>
  );
}
