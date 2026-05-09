import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/Badge';
import EstadoPaquete from '../rastreo/EstadoPaquete';
import MapaRastreo from '../rastreo/MapaRastreo';

export default function MisPedidosView() {
  const { currentUser, paquetes, repartidores } = useApp();
  const [selectedGuia, setSelectedGuia] = useState(null);

  const misPaquetes = paquetes.filter(
    p => p.destinatario.nombre === currentUser?.nombre || p.remitente.nombre === currentUser?.nombre
  );

  const selectedPaquete = misPaquetes.find(p => p.guia === selectedGuia);
  const selectedRepartidor = selectedPaquete?.repartidorId 
    ? repartidores.find(r => r.id === selectedPaquete.repartidorId) 
    : null;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold text-slate-800">Mis Pedidos</h1>
      <p className="text-sm text-slate-400">Historial de envíos y rastreo en tiempo real</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Lista de pedidos */}
        <div className="bg-white rounded-xl shadow-card border border-slate-100 overflow-hidden lg:col-span-1">
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800">Historial de envíos</h3>
            <p className="text-xs text-slate-400">Selecciona un paquete para ver el detalle</p>
          </div>
          <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
            {misPaquetes.length === 0 ? (
              <div className="p-4 text-center text-sm text-slate-400">No tienes pedidos registrados</div>
            ) : (
              misPaquetes.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedGuia(p.guia)}
                  className={`w-full text-left p-4 hover:bg-slate-50 transition-colors ${selectedGuia === p.guia ? 'bg-brand/5 border-l-2 border-brand' : ''}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-brand">{p.guia}</span>
                    <Badge estado={p.estado} />
                  </div>
                  <div className="text-sm font-semibold text-slate-700">{p.destinatario.direccion.split(',')[0]}</div>
                  <div className="text-xs text-slate-400 mt-1">{new Date(p.fechaCreacion).toLocaleDateString()}</div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Detalle del pedido */}
        <div className="lg:col-span-2 space-y-6">
          {selectedPaquete ? (
            <>
              <EstadoPaquete paquete={selectedPaquete} repartidor={selectedRepartidor} />
              <div className="bg-white rounded-xl shadow-card border border-slate-100 overflow-hidden" style={{ minHeight: '300px' }}>
                <div className="p-4 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-slate-800">📍 Ubicación en tiempo real</h3>
                </div>
                <div style={{ height: '300px' }}>
                  <MapaRastreo repartidorId={selectedPaquete.repartidorId} />
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl shadow-card border border-slate-100 p-10 text-center text-slate-400 flex flex-col items-center justify-center h-full min-h-[400px]">
              <span className="text-4xl mb-4">📦</span>
              <p>Selecciona un pedido de la lista para ver su estado y ubicación</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
