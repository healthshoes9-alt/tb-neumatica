import { Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavClick: (tab: 'home' | 'advisor' | 'calculators' | 'catalog' | 'location' | 'downloads') => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  return (
    <footer className="w-full py-12 px-6 bg-surface-container-lowest border-t border-outline-variant/30 flex flex-col items-center gap-6 mt-12 mb-18 md:mb-0">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center gap-6 text-center">
        {/* Brand */}
        <div className="font-sans font-extrabold text-2xl tracking-tighter text-on-surface">
          TB NEUMÁTICA
        </div>

        {/* Small subtitle description */}
        <p className="font-sans text-xs text-on-surface-variant max-w-md leading-relaxed">
          Especialistas en venta, instalación y servicio técnico preventivo/correctivo de compresores industriales de tornillo, pistón y tratamiento secador de aire en todo el Bajío.
        </p>

        {/* Technical help contact bullet rails */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-sans text-outline">
          <span className="flex items-center gap-1.5">
            <MapPin size={12} className="text-secondary" /> León, Gto.
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={12} className="text-secondary" /> +52 477 136 1031
          </span>
          <span className="flex items-center gap-1.5">
            <Mail size={12} className="text-secondary" /> info@tbneumatica.com
          </span>
        </div>

        {/* Links row */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-xs text-outline justify-center">
          <button 
            onClick={() => onNavClick('home')} 
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Inicio
          </button>
          <button 
            onClick={() => onNavClick('catalog')} 
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Catálogo
          </button>
          <button 
            onClick={() => onNavClick('downloads')} 
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Fichas y Descargas
          </button>
          <button 
            onClick={() => onNavClick('location')} 
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Ubicación y Matriz
          </button>
          <button 
            onClick={() => onNavClick('calculators')} 
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Calculadoras Técnicas
          </button>
        </div>

        <div className="h-[1px] bg-outline-variant/10 w-full max-w-2xl my-2" />

        {/* Copyright */}
        <div className="font-sans text-2xs text-outline-variant tracking-wider leading-relaxed">
          © 2026 TB Neumática y Maquinaria y Distribuciones Industriales. León, Gto. Todos los derechos reservados.<br />
          Las marcas Hertz, Silverline, Carroll y sus respectivos logotipos son propiedad de sus titulares legítimos.
        </div>
      </div>
    </footer>
  );
}
