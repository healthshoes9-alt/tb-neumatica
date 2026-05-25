import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Advisor from './components/Advisor';
import Calculators from './components/Calculators';
import Catalog from './components/Catalog';
import Location from './components/Location';
import Downloads from './components/Downloads';
import Footer from './components/Footer';
import QuoteCart from './components/QuoteCart';
import { Product, QuoteItem } from './types';
import { PRODUCTS } from './data';
import { 
  FileText, 
  MessageSquare, 
  Settings, 
  Phone, 
  ArrowRight, 
  ArrowUpRight, 
  Layers, 
  Sparkles, 
  Wrench,
  Gauge, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'advisor' | 'calculators' | 'catalog' | 'location' | 'downloads'>('home');
  const [cart, setCart] = useState<QuoteItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Auto scroll to top on tab changes to ensure smooth navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleAddProductToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    
    // Play a friendly notifications banner
    setNotification(`"${product.name}" agregado a tu cotización.`);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleUpdateQty = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const cartProductIds = cart.map((item) => item.product.id);
  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="bg-surface text-on-surface min-h-screen relative font-sans flex flex-col justify-between">
      {/* Floating Alert / Status Notification banner */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 bg-secondary-container text-on-secondary px-4 py-3 rounded-lg border border-secondary shadow-[0_0_15px_rgba(0,219,231,0.3)] animate-fadeIn flex items-center gap-2.5 text-xs font-semibold">
          <CheckCircle2 size={16} className="text-secondary" />
          <span>{notification}</span>
          <button 
            onClick={() => setNotification(null)}
            className="ml-2 font-mono hover:text-white"
          >
            [x]
          </button>
        </div>
      )}

      {/* Primary Top App Bar */}
      <Header
        activeTab={activeTab}
        onNavClick={(tab) => setActiveTab(tab)}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Application Content Wrapper */}
      <main className="pt-24 pb-16 max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10 w-full flex-grow">
        {activeTab === 'home' && (
          <div className="flex flex-col gap-10 animate-fadeIn">
            {/* Immersive Hero section */}
            <Hero 
              onStartAdvisor={() => setActiveTab('advisor')} 
              onBrowseCatalog={() => setActiveTab('catalog')} 
            />

            {/* Sponsoring authorized industrial brands */}
            <Brands />

            {/* Visual Preview segment corresponding to the exact design specifications */}
            <section className="flex flex-col gap-6">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="font-sans font-extrabold text-2xl text-primary">Nuestros Equipos Destacados</h2>
                  <p className="font-sans text-xs text-on-surface-variant">Tecnología de última generación con soporte e instalación integrada en el Bajío.</p>
                </div>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-secondary-container hover:text-secondary font-bold uppercase tracking-wider transition-colors"
                >
                  Ver Catálogo completo <ArrowRight size={14} />
                </button>
              </div>

              {/* Bento-style Grid representation of products from design */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* 1. Screw Compressor Card */}
                <div className="bg-surface-container rounded-xl border border-outline-variant/30 overflow-hidden flex flex-col justify-between group">
                  <div className="h-44 relative overflow-hidden bg-surface-container-lowest p-4 flex items-center justify-center">
                    <img 
                      alt="Tornillo Rotativo Compressor" 
                      className="max-h-full max-w-full object-contain mix-blend-screen opacity-90 group-hover:scale-105 transition-all duration-300"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh4zgP1LAUZ531GYLKxvwTfqbHVAREK063FL6AN-tO8T5IwVzpwdE40ln2w1eeLcv2kDw76N-JqiY2Q2MxIa7fwGNvDIM5KUMTIzi6mh0HbkEhQcGCyK-JSWi4zzKy0bNr_olCzmae79x8M7Tq7maxqwzAmFyoR8ItzOSV8wabSP6z5GhXlWTUN6HwSUYvRFkoT8W1vuyKR5U2iWjKenamPchisyrDRKy5FMcA1yS3FMftP5eT8b0cwRuDIDgH0p6AWOVzt9t057Eh"
                    />
                    <span className="absolute top-3 left-3 bg-secondary-container/10 text-secondary border border-secondary-container/20 font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                      Hertz Kompressoren
                    </span>
                  </div>
                  <div className="p-4 border-t border-outline-variant/20 flex flex-col gap-1.5 text-left bg-surface-container-high/40">
                    <h3 className="font-sans font-extrabold text-sm text-on-surface">Compresor de Tornillo Rotativo</h3>
                    <p className="text-xs text-on-surface-variant line-clamp-2">Arranque suave, velocidad variable e inversores de última generación para plantas continuas.</p>
                    <button 
                      onClick={() => {
                        setActiveTab('catalog');
                      }}
                      className="text-secondary-container hover:text-secondary font-mono text-[10px] uppercase font-bold tracking-wider mr-auto flex items-center gap-1 mt-1 transition-colors"
                    >
                      Explorar modelos <ArrowRight size={12} />
                    </button>
                  </div>
                </div>

                {/* 2. Piston Compressor Card */}
                <div className="bg-surface-container rounded-xl border border-outline-variant/30 overflow-hidden flex flex-col justify-between group">
                  <div className="h-44 relative overflow-hidden bg-surface-container-lowest p-4 flex items-center justify-center">
                    <img 
                      alt="Piston Compressor" 
                      className="max-h-full max-w-full object-contain mix-blend-screen opacity-90 group-hover:scale-105 transition-all duration-300"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHYyerMcHc3Y1q06aU0MLzlZx0doqu6Yji_8cAFnSmOawEx4W4IZ1rmUr7Bv9KrTVwpUUb5QSs68TZI6T37lZKrYo1u2FVifbap2ljJp5RkpV_mCwpAZ5Psb35yBHVXi0koZPwOpH8YR1NIzwWCoOHiV6S6eNIDYCQ1h5cGk7uW0-ovDFKPFpfRpi0VTRRrp2RsiYQqanG5wug5bK_O790FaHqxkLSMI-Z8GqVYGX_lQ7EZA1BXM2VQuN6bOwwYYTqfg7r8cPHQFVK"
                    />
                    <span className="absolute top-3 left-3 bg-secondary-container/10 text-secondary border border-secondary-container/20 font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                      Silverline Professional
                    </span>
                  </div>
                  <div className="p-4 border-t border-outline-variant/20 flex flex-col gap-1.5 text-left bg-surface-container-high/40">
                    <h3 className="font-sans font-extrabold text-sm text-on-surface">Compresores de Pistón</h3>
                    <p className="text-xs text-on-surface-variant line-clamp-2">Cabezales indestructibles de hierro fundido a bajas revoluciones y tanques certificados ASME.</p>
                    <button 
                      onClick={() => {
                        setActiveTab('catalog');
                      }}
                      className="text-secondary-container hover:text-secondary font-mono text-[10px] uppercase font-bold tracking-wider mr-auto flex items-center gap-1 mt-1 transition-colors"
                    >
                      Explorar modelos <ArrowRight size={12} />
                    </button>
                  </div>
                </div>

                {/* 3. Dryers / Treatment Card */}
                <div className="bg-surface-container rounded-xl border border-outline-variant/30 overflow-hidden flex flex-col justify-between group">
                  <div className="h-44 relative overflow-hidden bg-surface-container-lowest p-4 flex items-center justify-center">
                    <img 
                      alt="Oil-Free CleanAir Scroll Compressor" 
                      className="max-h-full max-w-full object-contain mix-blend-screen opacity-90 group-hover:scale-105 transition-all duration-300"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8UbGZWGBtHxnbCcDOa7_U9CQMEx6JI8Gcfe7l0bEqkX5w4vYHV-wM5DBp0LGUwebBop4FVS_bk-nJK3jpSM3ZLv-mFqgu3X5yLrhDhIU0spSJXZvpC9v6UjoM9_xlE4142Ep08HE_HHA4EyFuGenn-YfC5alqQGVz-r_T_CgTcmnxa7croIhMTCGfWGSf_oguo5WhglbkOtOJJjW1LOmZSOnVA9O05ijgKcSzG6SdcVxDi2vUs9VZOOrfQJBaR1R0bTxUWlZYrvW1"
                    />
                    <span className="absolute top-3 left-3 bg-secondary-container/10 text-secondary border border-secondary-container/20 font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                      Hertz Scroll Purity
                    </span>
                  </div>
                  <div className="p-4 border-t border-outline-variant/20 flex flex-col gap-1.5 text-left bg-surface-container-high/40">
                    <h3 className="font-sans font-extrabold text-sm text-on-surface">Aire Libre de Aceite (Clase 0)</h3>
                    <p className="text-xs text-on-surface-variant line-clamp-2">Especialistas para áreas farmacéuticas, clínicas dentales y embotelladoras de alimentos exigentes.</p>
                    <button 
                      onClick={() => {
                        setActiveTab('catalog');
                      }}
                      className="text-secondary-container hover:text-secondary font-mono text-[10px] uppercase font-bold tracking-wider mr-auto flex items-center gap-1 mt-1"
                    >
                      Explorar modelos <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Mobile CTA wrapper to explore */}
              <button
                onClick={() => setActiveTab('catalog')}
                className="sm:hidden w-full text-center py-3 bg-surface-container-high border border-outline-variant/40 rounded-lg text-xs font-mono font-bold uppercase tracking-wider text-secondary mt-1 flex justify-center items-center gap-2"
              >
                Ingresar al Catálogo <ArrowRight size={14} />
              </button>
            </section>

            {/* Quick Audit call-out banner (Value Add) */}
            <section className="p-6 md:p-8 rounded-xl bg-gradient-to-r from-primary-container/15 via-inverse-primary/5 to-surface-container-low border border-primary-container/30 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 hidden lg:block">
                <Settings size={180} className="text-primary animate-spin" style={{ animationDuration: '30s' }} />
              </div>
              
              <div className="max-w-2xl flex flex-col gap-3">
                <span className="font-mono text-[10px] uppercase font-bold text-secondary-container bg-surface-container border border-outline-variant/30 px-2.5 py-1 rounded w-fit">
                  PÓLIZAS DE SERVICIO Y AUDITORÍAS
                </span>
                <h3 className="font-sans font-extrabold text-xl text-on-surface tracking-tight">
                  ¿Sospechas que tu planta tiene fugas de aire comprimido?
                </h3>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Las fugas representan hasta un 30% de desperdicio de energía eléctrica en compresores. Realizamos auditorías ultrasónicas de flujo con equipo certificado de calibración. Diseñamos redes "Loop" balanceadas y resolvemos caídas de presión excesivas de forma garantizada.
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                  <button
                    onClick={() => setActiveTab('location')}
                    className="py-2.5 px-4 bg-secondary-container text-on-secondary hover:shadow-[0_0_12px_rgba(0,219,231,0.4)] rounded font-sans text-xs font-bold transition-all uppercase tracking-wider cursor-pointer"
                  >
                    Agendar Auditoría Técnica ➜
                  </button>
                  <a
                    href="https://wa.me/524771361031?text=Hola%20TB%20Neum%C3%A1tica.%20Me%20gustar%C3%ADa%20cotizar%20una%20p%C3%B3liza%20de%20mantenimiento%20o%20reparaci%C3%B3n."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 border border-outline-variant/40 hover:border-outline text-outline hover:text-on-surface rounded font-sans text-xs font-bold transition-colors block text-center"
                  >
                    Hablar con un Ingeniero Soporte
                  </a>
                </div>
              </div>
            </section>

            {/* Matrix Location quick glance */}
            <Location />
          </div>
        )}

        {activeTab === 'advisor' && (
          <div className="animate-fadeIn">
            <Advisor 
              onAddProductToCart={handleAddProductToCart} 
              onNavigateToTab={(tab) => setActiveTab(tab)} 
            />
          </div>
        )}

        {activeTab === 'calculators' && (
          <div className="animate-fadeIn">
            <Calculators />
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="animate-fadeIn">
            <Catalog 
              onAddProductToCart={handleAddProductToCart} 
              cartProductIds={cartProductIds} 
            />
          </div>
        )}

        {activeTab === 'location' && (
          <div className="animate-fadeIn">
            <Location />
          </div>
        )}

        {activeTab === 'downloads' && (
          <div className="animate-fadeIn">
            <Downloads />
          </div>
        )}
      </main>

      {/* Floating Side Drawer Cart for Quote Summary */}
      <QuoteCart
        isOpen={isCartOpen}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClose={() => setIsCartOpen(false)}
      />

      {/* Footer Navigation Segment */}
      <Footer onNavClick={(tab) => setActiveTab(tab)} />

      {/* Bottom Navigation Stick bar for Responsive Mobile Layout */}
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center h-16 px-4 bg-surface-container/95 backdrop-blur-md rounded-t-xl border-t border-outline-variant/50 shadow-[0_-4px_15px_rgba(0,219,231,0.08)] md:hidden">
        <button
          onClick={() => {
            setIsCartOpen(true);
          }}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-secondary scale-95 active:scale-90 transition-transform w-24 rounded-lg p-1 cursor-pointer"
        >
          <FileText size={18} className="mb-0.5" />
          <span className="font-mono text-[9px] font-bold tracking-tight uppercase">Cotizar Ahora ({totalCartCount})</span>
        </button>

        <a
          href="https://wa.me/524771361031?text=Hola%20TB%20Neum%C3%A1tica,%20solicito%20atenci%C3%B3n%20para%20equipos%20y%20mantenimiento%20industrial."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-tertiary font-bold hover:text-white scale-95 active:scale-90 transition-transform w-24 rounded-lg p-1 relative cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5 text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
            <MessageSquare size={18} />
          </span>
          <span className="font-mono text-[9px] font-bold tracking-tight uppercase">WhatsApp</span>
        </a>
      </nav>
    </div>
  );
}
