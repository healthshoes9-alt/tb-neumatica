import { useState } from 'react';
import { BRANDS } from '../data';
import { Brand } from '../types';
import { Award, Globe, ShieldCheck, ChevronRight } from 'lucide-react';

interface BrandsProps {
  onSelectBrand?: (brandId: string) => void;
}

export default function Brands({ onSelectBrand }: BrandsProps) {
  const [activeBrand, setActiveBrand] = useState<Brand | null>(null);

  return (
    <section className="flex flex-col gap-5 w-full">
      {/* Title separator */}
      <div className="flex items-center gap-2">
        <div className="h-px bg-secondary/20 flex-grow"></div>
        <span className="font-mono text-xs text-secondary font-semibold uppercase tracking-widest px-3 py-1 bg-surface-container/60 rounded-full border border-outline-variant/30">
          MARCAS AUTORIZADAS
        </span>
        <div className="h-px bg-secondary/20 flex-grow"></div>
      </div>

      {/* Brand Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BRANDS.map((brand) => (
          <button
            key={brand.id}
            onClick={() => setActiveBrand(activeBrand?.id === brand.id ? null : brand)}
            className={`flex flex-col items-center justify-between p-6 bg-surface-container rounded-xl border transition-all text-center group cursor-pointer h-52 relative overflow-hidden
              ${activeBrand?.id === brand.id 
                ? 'border-secondary-container bg-surface-container-high/60 shadow-[0_0_15px_rgba(0,219,231,0.15)]' 
                : 'border-outline-variant/30 hover:border-outline hover:bg-surface-container-high'
              }`}
          >
            {/* Top badge */}
            <span className="absolute top-2 right-2 text-[10px] font-mono uppercase bg-surface-container-lowest text-outline px-1.5 py-0.5 rounded border border-outline-variant/30">
              {brand.origin}
            </span>

            {/* Logo area */}
            <div className="h-20 flex items-center justify-center p-2 w-full">
              <img
                alt={`${brand.name} logo`}
                className="max-h-12 max-w-full object-contain filter brightness-95 group-hover:brightness-100 transition-all"
                src={brand.logoUrl}
              />
            </div>

            {/* Title / Action */}
            <div className="mt-2 w-full">
              <h3 className="font-sans font-bold text-sm text-on-surface mb-1">{brand.name}</h3>
              <p className="font-mono text-[10px] text-secondary font-medium uppercase tracking-wider flex items-center justify-center gap-1 group-hover:text-secondary-container">
                {activeBrand?.id === brand.id ? 'Ocultar detalles ▲' : 'Ver especialidades ▼'}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Brand Details Drawer (Expands dynamically on click) */}
      {activeBrand && (
        <div className="glass-panel p-6 rounded-xl border border-secondary-container/30 bg-surface-container-high/40 animate-fadeIn flex flex-col md:flex-row gap-6 text-left items-start">
          <div className="h-16 w-16 bg-surface-container-lowest rounded-lg border border-outline-variant/40 p-2 flex items-center justify-center shrink-0">
            <img
              alt={`${activeBrand.name} miniaturized logo`}
              className="max-h-10 max-w-full object-contain"
              src={activeBrand.logoUrl}
            />
          </div>

          <div className="flex-grow flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <h4 className="font-sans font-bold text-base text-on-surface">{activeBrand.name}</h4>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container-lowest text-outline text-xs font-mono">
                <Globe size={12} className="text-secondary" /> {activeBrand.origin}
              </span>
            </div>

            <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
              {activeBrand.description}
            </p>

            <div className="h-[1px] bg-outline-variant/30 my-1" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
              <div className="flex items-center gap-2">
                <Award size={14} className="text-secondary-container" />
                <span>
                  <strong className="text-on-surface font-semibold">Especialidad:</strong> {activeBrand.specialty}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-tertiary" />
                <span>Soporte, refacciones originales y diagnóstico neumático directo.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
