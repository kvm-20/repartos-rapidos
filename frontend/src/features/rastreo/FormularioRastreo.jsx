import { useState } from 'react';

export default function FormularioRastreo({ onResult }) {
  const [guia, setGuia] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!guia.trim()) return;
    setLoading(true);
    setError('');
    // Simulamos un pequeño delay para realismo
    await new Promise(r => setTimeout(r, 600));
    const { API } = await import('../../services/api');
    const paquete = await API.getPaquetePorGuia(guia);
    setLoading(false);
    if (!paquete) {
      setError('Número de guía no encontrado. Prueba con: RR-2025-0001, RR-2025-0002, RR-2025-0003');
      onResult(null);
    } else {
      onResult(paquete);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xl">
      <div className="flex-1">
        <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wide">
          Número de guía
        </label>
        <input
          id="guia-input"
          type="text"
          value={guia}
          onChange={e => { setGuia(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="Ej: RR-2025-0001"
          className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-white placeholder-white/40
            outline-none focus:ring-2 focus:ring-white/40 focus:border-white/50 transition-all text-sm font-medium"
        />
        {error && (
          <p className="mt-2 text-xs text-red-300 bg-red-900/30 rounded-lg px-3 py-2">{error}</p>
        )}
      </div>
      <button
        id="btn-rastrear"
        onClick={handleSearch}
        disabled={loading}
        className="self-end px-7 py-3 bg-white text-brand font-bold rounded-xl text-sm hover:bg-white/90 transition-all
          disabled:opacity-60 disabled:cursor-not-allowed shadow-lg whitespace-nowrap"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin" />
            Buscando...
          </span>
        ) : 'Rastrear →'}
      </button>
    </div>
  );
}
