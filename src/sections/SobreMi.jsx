export default function SobreMi() {
  return (
    <section className="px-5 py-16 sm:py-24 bg-[#e7c9bc] text-[#442f2d]">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
        <img
          src="/landing-img.jpeg"
          alt="Maria Laura Ballés"
          className="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-full object-cover border-4 border-white shadow-lg"
        />
        <div>
          <h2 className="font-montserrat font-semibold text-2xl md:text-4xl mb-4">Sobre mí</h2>
          <p className="text-base sm:text-lg leading-relaxed">
            Soy Laura Balles, abogada, con más de 20 años de experiencia resolviendo conflictos familiares. Te acompaño en divorcios, sucesiones y otros temas de familia con un enfoque humano y cercano: te explico cada paso con palabras simples para que avances con claridad y seguridad.
          </p>
        </div>
      </div>
    </section>
  );
}
