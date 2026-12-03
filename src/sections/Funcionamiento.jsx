import { Check, Video, Clock, FileText, DollarSign } from 'lucide-react';

const datos = [
  { Icon: Video, titulo: 'Modalidad', texto: '100% online (videollamada).' },
  { Icon: Clock, titulo: 'Duración', texto: '45 minutos, máximo 1 hora.' },
  { Icon: DollarSign, titulo: 'Valor', texto: '70.000' },
  { Icon: FileText, titulo: 'Incluye', texto: 'Escucha, aclaración de dudas y posibles pasos a seguir.' },
  { Icon: Check, titulo: 'Horarios disponibles', texto: 'Mañana (8:30 a 12:30) y tarde (16:30 a 19:30).' },
];

export default function Funcionamiento({ onOpenModal }) {
  return (
    <section className="px-5 py-16 sm:py-24 bg-[#f6ece7] text-[#442f2d]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-montserrat font-semibold text-2xl md:text-4xl mb-10">
          ¿Cómo funciona la consulta?
        </h2>
        <dl className="grid gap-4 md:grid-cols-2 text-left">
          {datos.map(({ Icon, titulo, texto }) => (
            <div key={titulo} className="rounded-2xl bg-white p-6 shadow-sm">
              <dt className="flex items-center gap-3 font-montserrat font-semibold">
                <Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
                {titulo}
              </dt>
              <dd className="mt-2 leading-relaxed">{texto}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={onOpenModal}
          className="mt-10 rounded-full bg-[#604346] px-8 py-4 text-base sm:text-lg font-bold text-white transition hover:bg-[#442f2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#604346]"
        >
          Agendá tu consulta online
        </button>
      </div>
    </section>
  );
}
