import { InstagramIcon } from 'lucide-react';

const enlace = 'inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2 hover:bg-white/10 transition';

export default function Footer() {
  return (
    <footer className="px-5 py-10 text-center text-sm bg-[#604346] text-white space-y-5">
      <p className="text-base">Maria Laura Ballés, abogada en familia y sucesiones.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a className={enlace} href="https://instagram.com/abogadalauraballes" target="_blank" rel="noopener noreferrer">
          <InstagramIcon className="w-4 h-4" aria-hidden="true" /> Instagram
        </a>
      </div>
      <p className="max-w-md mx-auto text-white/80">
        Consultas online, no constituye relación abogado-cliente hasta confirmación de servicios.
      </p>
      <p className="text-xs text-white/80">
        App web desarrollada por{' '}
        <a href="https://www.instagram.com/lituweb" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
          @lituweb
        </a>
      </p>
    </footer>
  );
}
