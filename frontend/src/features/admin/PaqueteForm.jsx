import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const TIPOS = ['Documentos', 'Electrónico', 'Ropa', 'Alimentos', 'Otro'];

const STEPS = ['Datos básicos', 'Asignación', 'Confirmación'];

const emptyForm = {
  remNombre: '', remTelefono: '', remDireccion: '',
  destNombre: '', destTelefono: '', destDireccion: '',
  peso: '', largo: '', ancho: '', alto: '',
  tipo: 'Documentos',
};

export default function PaqueteForm() {
  const { createPaquete, showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [step] = useState(0); // visual only

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const required = ['remNombre', 'remTelefono', 'remDireccion', 'destNombre', 'destTelefono', 'destDireccion', 'peso'];
    const newErrors = {};
    required.forEach(k => { if (!form[k].trim()) newErrors[k] = true; });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) { showToast('⚠️ Por favor completa todos los campos requeridos', 'error'); return; }

    const datos = {
      remitente:   { nombre: form.remNombre, telefono: '+57' + form.remTelefono, direccion: form.remDireccion },
      destinatario:{ nombre: form.destNombre, telefono: '+57' + form.destTelefono, direccion: form.destDireccion },
      dimensiones: { peso: parseFloat(form.peso)||0, largo: parseFloat(form.largo)||0, ancho: parseFloat(form.ancho)||0, alto: parseFloat(form.alto)||0, tipo: form.tipo },
    };
    const nuevo = await createPaquete(datos);
    showToast(`✅ Envío creado · Guía: ${nuevo.guia}`);
    setForm(emptyForm);
    navigate('/admin/dashboard');
  };

  const inputCls = (field) =>
    `w-full px-3 py-2.5 border rounded-lg text-sm outline-none transition-all focus:ring-2 focus:ring-brand/30
     ${errors[field] ? 'border-danger focus:border-danger' : 'border-slate-200 focus:border-brand'}`;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-xl font-bold text-slate-800 mb-1">Registrar nuevo paquete</h1>
      <p className="text-sm text-slate-400 mb-6">Completa todos los campos para crear un nuevo envío</p>

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
              ${i === step ? 'bg-brand border-brand text-white' : i < step ? 'bg-teal border-teal text-white' : 'bg-white border-slate-200 text-slate-400'}`}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className={`text-xs font-medium ${i === step ? 'text-brand' : 'text-slate-400'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="w-8 h-px bg-slate-200 mx-1" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-6">
        {/* ── Formulario principal ── */}
        <div className="col-span-2 bg-white rounded-xl shadow-card border border-slate-100 p-6 space-y-6">

          {/* Remitente */}
          <section>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4 pb-2 border-b border-slate-100">
              📤 Remitente
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Nombre completo *</label>
                <input id="rem-nombre" className={inputCls('remNombre')} placeholder="Ej: Carlos López Martínez" value={form.remNombre} onChange={set('remNombre')} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Teléfono *</label>
                <div className="flex gap-2">
                  <input className="w-16 px-2 py-2.5 border border-slate-200 rounded-lg text-sm text-center bg-slate-50" value="+57" readOnly />
                  <input id="rem-telefono" className={inputCls('remTelefono')} placeholder="300 000 0000" value={form.remTelefono} onChange={set('remTelefono')} />
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Dirección de recogida *</label>
                <input id="rem-direccion" className={inputCls('remDireccion')} placeholder="Calle, número, barrio, ciudad" value={form.remDireccion} onChange={set('remDireccion')} />
              </div>
            </div>
          </section>

          {/* Destinatario */}
          <section>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4 pb-2 border-b border-slate-100">
              📥 Destinatario
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Nombre completo *</label>
                <input id="dest-nombre" className={inputCls('destNombre')} placeholder="Ej: María Torres Gómez" value={form.destNombre} onChange={set('destNombre')} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Teléfono *</label>
                <div className="flex gap-2">
                  <input className="w-16 px-2 py-2.5 border border-slate-200 rounded-lg text-sm text-center bg-slate-50" value="+57" readOnly />
                  <input id="dest-telefono" className={inputCls('destTelefono')} placeholder="310 000 0000" value={form.destTelefono} onChange={set('destTelefono')} />
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Dirección de entrega *</label>
                <input id="dest-direccion" className={inputCls('destDireccion')} placeholder="Calle, número, barrio, ciudad" value={form.destDireccion} onChange={set('destDireccion')} />
              </div>
            </div>
          </section>

          {/* Dimensiones */}
          <section>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4 pb-2 border-b border-slate-100">
              📐 Dimensiones del paquete
            </h2>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[['peso','Peso (kg)','0.0','step="0.1"'],['largo','Largo (cm)','0'],['ancho','Ancho (cm)','0'],['alto','Alto (cm)','0']].map(([field, label, ph, extra]) => (
                <div key={field}>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">{label} {field==='peso'&&'*'}</label>
                  <input
                    id={`dim-${field}`}
                    type="number"
                    step={field==='peso'?'0.1':undefined}
                    className={inputCls(field)}
                    placeholder={ph}
                    value={form[field]}
                    onChange={set(field)}
                  />
                </div>
              ))}
            </div>

            {/* Tipo chips */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">Tipo de contenido</label>
              <div className="flex flex-wrap gap-2">
                {TIPOS.map(t => (
                  <button
                    key={t}
                    type="button"
                    id={`tipo-${t.toLowerCase()}`}
                    onClick={() => setForm(f => ({ ...f, tipo: t }))}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all
                      ${form.tipo === t
                        ? 'bg-brand text-white border-brand shadow-sm'
                        : 'bg-white text-slate-500 border-slate-200 hover:border-brand/50'
                      }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex justify-between pt-2">
            <button type="button" onClick={() => navigate('/admin/dashboard')}
              className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" id="btn-registrar"
              className="px-6 py-2.5 rounded-lg bg-brand text-white text-sm font-semibold hover:bg-brand-dark transition-colors shadow-sm">
              Registrar envío →
            </button>
          </div>
        </div>

        {/* ── Sidebar derecho ── */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-card border border-slate-100 p-5">
            <div className="flex items-center gap-2 mb-1">
              <span>📋</span>
              <span className="text-sm font-semibold text-slate-700">Guía automática</span>
            </div>
            <p className="text-xs text-slate-400 mb-3">Al registrar se generará automáticamente el número de guía único.</p>
            <div className="text-xs text-slate-400 mb-1">Formato</div>
            <div className="font-mono text-brand font-bold">RR-2025-XXXX</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Hoy enviados', value: 24, sub: '↑ 12% vs ayer', type: 'up' },
              { label: 'En ruta', value: 18, sub: 'activos ahora', type: 'muted' },
              { label: 'Entregados', value: 156, sub: 'este mes', type: 'muted' },
              { label: 'Incidencias', value: 3, sub: 'atención requerida', type: 'warn' },
            ].map(m => (
              <div key={m.label} className="bg-white rounded-xl p-4 shadow-card border border-slate-100">
                <div className="text-[11px] text-slate-400 mb-1">{m.label}</div>
                <div className={`text-2xl font-bold ${m.type==='warn'?'text-danger':'text-slate-800'}`}>{m.value}</div>
                <div className={`text-[10px] mt-0.5 ${m.type==='up'?'text-teal':m.type==='warn'?'text-danger':'text-slate-400'}`}>{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
