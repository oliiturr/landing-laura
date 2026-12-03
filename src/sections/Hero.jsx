export default function Hero({ onOpenModal }) {
  return (
    <section
      className="min-h-[80svh] flex items-center justify-center bg-cover bg-center px-5 py-16"
      style={{
        backgroundImage:
          "linear-gradient(rgba(40, 24, 26, 0.55), rgba(40, 24, 26, 0.65)), url('/hero.png')",
      }}
    >
      <div className="max-w-3xl text-center text-white">
        <p className="mb-4 text-xs sm:text-sm uppercase tracking-[0.2em]">
          Maria Laura Ballés · Abogada
        </p>
        <h1 className="font-montserrat font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight">
          Consultas Legales Online sobre Familia y Sucesiones
        </h1>
        <p className="mt-5 text-base sm:text-lg max-w-xl mx-auto">
          Con un enfoque humano, para que encuentres claridad y soluciones en momentos importantes de tu vida.
        </p>
        <button
          type="button"
          onClick={onOpenModal}
          className="mt-8 rounded-full bg-[#604346] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-lg transition hover:bg-[#442f2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Agendá tu consulta online
        </button>
      </div>
    </section>
  );
}
