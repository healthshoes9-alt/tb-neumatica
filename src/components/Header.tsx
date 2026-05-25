import { useState } from 'react';
import { Menu, Settings, X, Phone, FileText, CheckCircle } from 'lucide-react';

interface HeaderProps {
  onNavClick: (tab: 'home' | 'advisor' | 'calculators' | 'catalog' | 'location' | 'downloads') => void;
  activeTab: string;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ onNavClick, activeTab, cartCount, onOpenCart }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'advisor', label: 'Asesor Neumático' },
    { id: 'calculators', label: 'Calculadoras Técnicas' },
    { id: 'catalog', label: 'Nuestros Equipos' },
    { id: 'downloads', label: 'Descargas' },
    { id: 'location', label: 'Ubicación y Matriz' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 border-b border-outline-variant/30 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-18 flex justify-between items-center">
        {/* Left: Mobile Menu Indicator & BRAND */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menú de Navegación"
            className="md:hidden text-primary hover:text-secondary-fixed-dim transition-colors p-1"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <button 
            onClick={() => onNavClick('home')}
            className="font-sans font-extrabold tracking-tighter text-xl text-primary bg-gradient-to-r from-primary to-inverse-primary bg-clip-text text-transparent text-left"
          >
            TB NEUMÁTICA
          </button>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id as any)}
              className={`font-sans font-medium text-sm transition-all duration-200 relative py-1 px-1
                ${activeTab === item.id 
                  ? 'text-secondary-container font-semibold' 
                  : 'text-on-surface-variant hover:text-on-surface'
                }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary-container rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Right: Quick Action, Contact Phone & Quote Request Hook */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCart}
            aria-label="Carrito de Cotización"
            className="relative p-2 bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 rounded-lg text-primary transition-all flex items-center justify-center"
          >
            <FileText size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-secondary-container text-on-secondary font-mono text-[10px] font-bold animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="https://wa.me/524771361031"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 py-1.5 px-3 rounded-lg border border-tertiary-container/40 bg-tertiary-container/10 hover:bg-tertiary-container/20 text-tertiary transition-all font-mono text-xs"
          >
            <Phone size={14} />
            <span className="font-semibold">+52 477 136 1031</span>
          </a>
        </div>
      </div>

      {/* Mobile Sidebar / Menu Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-18 left-0 w-full bg-surface-container border-b border-outline-variant/60 shadow-xl transition-all p-4 flex flex-col gap-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavClick(item.id as any);
                setIsOpen(false);
              }}
              className={`text-left font-sans text-base py-2.5 px-4 rounded-lg transition-all ${
                activeTab === item.id 
                  ? 'bg-primary-container/20 text-secondary-container border-l-4 border-secondary-container pl-3 font-semibold' 
                  : 'text-on-surface-variant hover:bg-surface-dim'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="h-[1px] bg-outline-variant/30 my-2" />
          <a
            href="https://wa.me/524771361031"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 bg-tertiary text-on-tertiary rounded-lg font-semibold text-sm transition-all shadow-[0_0_15px_rgba(42,229,0,0.2)]"
          >
            <Phone size={16} />
            Llamar / WhatsApp Directo
          </a>
        </div>
      )}
    </header>
  );
}
