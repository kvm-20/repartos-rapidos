import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login, showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const user = await login(form.username, form.password);
    setLoading(false);
    if (user) {
      showToast(`✅ Bienvenido, ${user.nombre}`);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/admin/mis-pedidos');
    } else {
      setError('Credenciales incorrectas. Prueba: admin/admin o cliente/cliente');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center p-4">
      {/* Background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-teal/20 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 shadow-modal">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-brand rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3 shadow-lg shadow-brand/40">
              R
            </div>
            <h1 className="text-xl font-bold text-white">Repartos Rápidos SAS</h1>
            <p className="text-white/50 text-sm mt-1">Panel de administración</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wide">
                Usuario
              </label>
              <input
                id="login-username"
                type="text"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                placeholder="admin"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30
                  outline-none focus:ring-2 focus:ring-brand/60 focus:border-brand/60 transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wide">
                Contraseña
              </label>
              <input
                id="login-password"
                type="password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30
                  outline-none focus:ring-2 focus:ring-brand/60 focus:border-brand/60 transition-all text-sm"
              />
            </div>

            {error && (
              <div className="bg-danger/20 border border-danger/40 rounded-xl px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              id="btn-login"
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brand hover:bg-brand-dark text-white font-bold rounded-xl text-sm transition-all
                disabled:opacity-60 shadow-lg shadow-brand/30 mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Iniciando sesión...
                </span>
              ) : 'Iniciar sesión'}
            </button>
          </form>

          {/* Demo hints */}
          <div className="mt-6 p-3 bg-white/5 rounded-xl border border-white/10 text-xs text-white/40 space-y-1">
            <p className="font-semibold text-white/60">Cuentas de demo:</p>
            <p>👤 admin / admin — Panel completo</p>
            <p>👤 cliente / cliente — Vista cliente</p>
          </div>
        </div>

        {/* Public link */}
        <p className="text-center mt-4 text-white/40 text-xs">
          ¿Eres cliente?{' '}
          <a href="/rastreo" className="text-brand-light hover:underline">
            Rastrea tu paquete →
          </a>
        </p>
      </div>
    </div>
  );
}
