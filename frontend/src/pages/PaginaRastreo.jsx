import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormularioRastreo from '../features/rastreo/FormularioRastreo';
import EstadoPaquete from '../features/rastreo/EstadoPaquete';
import MapaRastreo from '../features/rastreo/MapaRastreo';
import { API } from '../services/api';

export default function PaginaRastreo() {
  const [paquete, setPaquete]       = useState(null);
  const [repartidor, setRepartidor] = useState(null);
  const navigate = useNavigate();

  const handleResult = async (paqueteEncontrado) => {
    if (!paqueteEncontrado) {
      setPaquete(null);
      setRepartidor(null);
      return;
    }
    setPaquete(paqueteEncontrado);
    if (paqueteEncontrado.repartidorId) {
      const reps = await API.getRepartidores();
      setRepartidor(reps.find(r => r.id === paqueteEncontrado.repartidorId) || null);
    } else {
      setRepartidor(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] pt-6 pb-16 px-6 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-teal/10 rounded-full blur-3xl pointer-events-none" />

        {/* Nav */}
        <nav className="max-w-5xl mx-auto flex items-center justify-between mb-12 relative">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center text-white font-bold text-lg shadow">R</div>
            <div>
              <div className="text-white font-bold text-sm leading-tight">Repartos Rápidos</div>
              <div className="text-white/40 text-xs">Mensajería confiable en Bogotá</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/50 text-sm hidden sm:block">¿Eres empleado?</span>
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 bg-white/10 border border-white/20 text-white text-sm font-semibold rounded-xl hover:bg-white/20 transition-all"
            >
              Iniciar sesión
            </button>
          </div>
        </nav>

        {/* Hero content */}
        <div className="max-w-5xl mx-auto relative text-center">
          <span className="inline-block px-3 py-1 bg-brand/30 border border-brand/40 text-brand-light text-xs font-semibold rounded-full mb-4 uppercase tracking-wide">
            🚀 Rastreo de envíos
          </span>
          <h1 className="text-4xl font-extrabold text-white mb-3">
            ¿Dónde está tu paquete?
          </h1>
          <p className="text-white/60 text-base mb-10 max-w-md mx-auto">
            Ingresa tu número de guía para ver el estado en tiempo real
          </p>
          <div className="flex justify-center">
            <FormularioRastreo onResult={handleResult} />
          </div>
        </div>
      </section>

      {/* Progress bar */}
      <div className="h-1 bg-gradient-to-r from-brand via-brand-light to-teal" />

      {/* ── Resultado ── */}
      {paquete && (
        <section className="max-w-5xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left — info */}
            <EstadoPaquete paquete={paquete} repartidor={repartidor} />

            {/* Right — mapa */}
            <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden" style={{ minHeight: '400px' }}>
              <div className="p-4 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-800">📍 Ubicación del repartidor</h3>
                <p className="text-xs text-slate-400">Última posición reportada</p>
              </div>
              <div style={{ height: '340px' }}>
                <MapaRastreo repartidorId={paquete.repartidorId} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="bg-[#1a1a2e] text-white/40 text-center text-xs py-6 mt-auto">
        <p>© 2025 Repartos Rápidos SAS · Bogotá, Colombia</p>
        <p className="mt-1">Soporte: soporte@repartosrapidos.co · WhatsApp: +57 300 000 0000</p>
      </footer>
    </div>
  );
}
