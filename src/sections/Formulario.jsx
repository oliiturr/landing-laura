import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../../firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

const motivos = [
  'Alimentos y régimen',
  'Divorcio y división de bienes',
  'Adopción',
  'Sucesión',
  'Negociación extra judicial',
  'Otro',
];

const horarios = ['Mañana (8:30 a 12:30)', 'Tarde (16:30 a 19:30)'];

const formInicial = { nombre: '', whatsapp: '', motivo: '', motivoOtro: '', horario: '' };

const campo =
  'w-full rounded-xl border border-[#c7a8a2] bg-white p-3 text-base text-[#3c281f] focus:border-[#604346] focus:outline-none focus:ring-2 focus:ring-[#604346]/40';
const etiqueta = 'mb-1 block text-sm font-semibold';

export default function FormularioModal({ isOpen, onClose }) {
  const [form, setForm] = useState(formInicial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const cambiar = (clave) => (e) => {
    const valor =
      clave === 'whatsapp' ? e.target.value.replace(/\D/g, '').slice(0, 10) : e.target.value;
    setForm((actual) => ({ ...actual, [clave]: valor }));
    setError('');
  };

  // Limpia el formulario cada vez que se abre
  useEffect(() => {
    if (isOpen) {
      setForm(formInicial);
      setError('');
      setLoading(false);
    }
  }, [isOpen]);

  // Bloquea el scroll del fondo y permite cerrar con Escape
  useEffect(() => {
    if (!isOpen) return;
    const alPresionar = (e) => e.key === 'Escape' && onClose();
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', alPresionar);
    return () => {
      document.body.style.overflow = overflowPrevio;
      window.removeEventListener('keydown', alPresionar);
    };
  }, [isOpen, onClose]);

  // Si la persona vuelve atrás desde el pago, el botón se reactiva
  useEffect(() => {
    const alVolver = () => setLoading(false);
    window.addEventListener('pageshow', alVolver);
    return () => window.removeEventListener('pageshow', alVolver);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const nombre = form.nombre.trim();
    const motivo = form.motivo === 'Otro' ? form.motivoOtro.trim() : form.motivo;
    const { whatsapp, horario } = form;

    if (!nombre || !whatsapp || !motivo || !horario) {
      setError('Por favor completá todos los campos.');
      return;
    }
    if (!/^[1-9]\d{9}$/.test(whatsapp)) {
      setError('Ingresá los 10 dígitos: código de área sin 0 y número sin 15.');
      return;
    }

    setLoading(true);
    const datos = { nombre, whatsapp: `+549${whatsapp}`, motivo, horario };

    let referencia;
try {
  const doc = await addDoc(collection(db, 'clientes'), { ...datos, creado: Timestamp.now() });
  referencia = doc.id;
} catch (err) {
  console.error(err);
  setError('Hubo un problema al enviar el formulario. Probá de nuevo.');
  setLoading(false);
  return;
}

    try {
      // 2. Avisar por Formspree
      const res = await fetch('https://formspree.io/f/xnnzwoay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(datos),
      });
      if (!res.ok) console.error('Formspree respondió', res.status);
    } catch (err) {
      // Los datos ya están guardados: no frenamos el pago
      console.error(err);
    }

    // 3. Redirigir al pago
    // 3. Crear el pago y redirigir
try {
  
  const res = await fetch('/api/crear-preferencia', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ referencia }),
  });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  const { url } = await res.json();
  window.location.href = url;
} catch (err) {
  console.error(err);
  setError('No pudimos iniciar el pago. Probá de nuevo.');
  setLoading(false);
}
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#28181a]/60 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-consulta"
            className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-[#f6ece7] p-4 text-[#3c281f] shadow-2xl min-[360px]:p-6 sm:max-w-lg sm:rounded-3xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-3 top-3 rounded-full p-2 hover:bg-[#e7c9bc]"
            >
              <X size={22} aria-hidden="true" />
            </button>

            <h2 id="titulo-consulta" className="mt-4 px-8 text-center font-montserrat text-xl font-semibold sm:text-2xl md:text-3xl">
              Agendá tu consulta online
            </h2>
            <p className="mb-6 mt-2 text-center text-sm">Videollamada de 45 minutos a 1 hora.</p>

            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="nombre" className={etiqueta}>Nombre y apellido</label>
                <input id="nombre" type="text" autoComplete="name" autoFocus
                  value={form.nombre} onChange={cambiar('nombre')} className={campo} />
              </div>

              <div>
                <label htmlFor="whatsapp" className={etiqueta}>WhatsApp</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">+54 9</span>
                  <input id="whatsapp" type="tel" inputMode="numeric" placeholder="3511234567"
                    aria-describedby="ayuda-whatsapp"
                    value={form.whatsapp} onChange={cambiar('whatsapp')} className={`${campo} pl-20`} />
                </div>
                <p id="ayuda-whatsapp" className="mt-1 text-xs">Código de área sin 0 y número sin 15.</p>
              </div>

              <div>
                <label htmlFor="motivo" className={etiqueta}>Motivo de consulta</label>
                <select id="motivo" value={form.motivo} onChange={cambiar('motivo')} className={campo}>
                  <option value="">Elegí una opción</option>
                  {motivos.map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>

              {form.motivo === 'Otro' && (
                <div>
                  <label htmlFor="motivoOtro" className={etiqueta}>Especificá el motivo</label>
                  <input id="motivoOtro" type="text" value={form.motivoOtro}
                    onChange={cambiar('motivoOtro')} className={campo} />
                </div>
              )}

              <fieldset>
                <legend className={etiqueta}>Franja horaria preferida</legend>
                <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                  {horarios.map((h) => (
                    <label key={h}
                      className={`cursor-pointer rounded-xl border p-3 text-center text-sm transition focus-within:ring-2 focus-within:ring-[#604346]/40 ${
                        form.horario === h ? 'border-[#604346] bg-[#e7c9bc]' : 'border-[#c7a8a2] bg-white'
                      }`}>
                      <input type="radio" name="horario" value={h} checked={form.horario === h}
                        onChange={cambiar('horario')} className="sr-only" />
                      {h}
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && (
                <p role="alert" className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-700">{error}</p>
              )}
              <p className="text-center text-xs">Valor $70.000, abonas con el link de pago y te redirige a WhatsApp para completar la reserva de la videollamada. Si necesitas reprogramar, avisame con 24hs de anticipación.</p>

              <button type="submit" disabled={loading}
                className="w-full rounded-full bg-[#604346] px-6 py-4 font-bold text-white transition hover:bg-[#442f2d] disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? 'Procesando...' : 'Confirmar consulta y abonar'}
              </button>

            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
