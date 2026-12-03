import { Users, Baby, HeartHandshake, Landmark, ListChecks, Scale } from 'lucide-react';

const temas = [
  { Icon: Users, texto: 'Alimentos y régimen de comunicación' },
  { Icon: HeartHandshake, texto: 'Divorcio y división de bienes' },
  { Icon: Baby, texto: 'Adopción por integración' },
  { Icon: Landmark, texto: 'Declaratoria de herederos y sucesiones' },
  { Icon: Scale, texto: 'Negociación extrajudicial' },
  { Icon: ListChecks, texto: 'Otros temas de familia' },
];

export default function ComoAyudo() {
  return (
    <section className="px-5 py-16 sm:py-24 bg-[#f6ece7] text-[#442f2d]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center font-montserrat font-semibold text-2xl md:text-4xl mb-4">
          ¿Cómo puedo ayudarte?
        </h2>
        <p className="max-w-xl mx-auto mb-10 text-center leading-relaxed">
          Si estás atravesando un momento difícil y no sabés por dónde empezar, puedo ayudarte a entender tus derechos y tus opciones para que tomes decisiones con tranquilidad.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {temas.map(({ Icon, texto }) => (
            <li key={texto} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
              <span className="shrink-0 rounded-full bg-[#e7c9bc] p-3">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </span>
              <span className="font-semibold leading-snug">{texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
