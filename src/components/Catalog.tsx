import { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { Grid, FileText, Plus, Check, Info, ArrowRight, TableProperties, HelpCircle } from 'lucide-react';

interface CatalogProps {
  onAddProductToCart: (product: Product) => void;
  cartProductIds: string[];
}

export default function Catalog({ onAddProductToCart, cartProductIds }: CatalogProps) {
  const [filterType, setFilterType] = useState<'all' | 'rotativo' | 'piston' | 'libre-aceite' | 'secador'>('all');
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);

  // Comparison State
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filteredProducts = filterType === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter((p) => p.type === filterType);

  const toggleExpand = (productId: string) => {
    setExpandedProductId(expandedProductId === productId ? null : productId);
  };

  const handleCompareToggle = (id: string) => {
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter((item) => item !== id));
    } else {
      if (compareIds.length >= 2) {
        // Replace first
        setCompareIds([compareIds[1], id]);
      } else {
        setCompareIds([...compareIds, id]);
      }
    }
  };

  const clearComparison = () => {
    setCompareIds([]);
  };

  return (
    <div className="flex flex-col gap-6 w-full text-left">
      {/* Catalog Title / Header */}
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-primary mb-1">Catálogo de Equipamiento Autorizado</h2>
          <p className="font-sans text-sm text-on-surface-variant">
            Equipos empacados bajo estándares internacionales listos para su puesta en marcha. Selecciona un modelo para ver especificaciones de ingeniería.
          </p>
        </div>
      </div>

      {/* Filter Category Row */}
      <div className="flex flex-wrap gap-2 py-2 border-b border-outline-variant/20">
        {[
          { id: 'all', label: 'Todos los Equipos' },
          { id: 'rotativo', label: 'Tornillo Rotativo' },
          { id: 'piston', label: 'Pistones Lubricados' },
          { id: 'libre-aceite', label: 'Libre de Aceite (Clase 0)' },
          { id: 'secador', label: 'Secadores de Aire' },
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setFilterType(btn.id as any)}
            className={`py-2 px-4 rounded-lg font-sans text-xs font-bold transition-all border cursor-pointer
              ${filterType === btn.id 
                ? 'bg-secondary-container text-on-secondary border-secondary-container shadow-sm' 
                : 'border-outline-variant/30 text-outline hover:text-on-surface hover:border-outline bg-surface-container-low/40'
              }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Product Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProducts.map((product) => {
          const isExpanded = expandedProductId === product.id;
          const isAdded = cartProductIds.includes(product.id);
          const isComparing = compareIds.includes(product.id);

          return (
            <div
              key={product.id}
              className={`bg-surface-container rounded-xl border overflow-hidden flex flex-col group transition-all duration-300
                ${isExpanded ? 'border-primary/50 ring-1 ring-primary/20' : 'border-outline-variant/30 hover:border-outline/50 hover:bg-surface-container-high/60'}
              `}
            >
              {/* Image box */}
              <div className="h-56 relative overflow-hidden bg-surface-container-lowest p-4 flex items-center justify-center border-b border-outline-variant/30 group-hover:bg-surface-container-lowest/10 transition-colors">
                {product.highEfficiency && (
                  <span className="absolute top-3 left-3 bg-tertiary-container/30 text-tertiary border border-tertiary/40 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider">
                    ALTA EFICIENCIA
                  </span>
                )}
                <span className="absolute top-3 right-3 text-[10px] font-mono bg-surface-container-high border border-outline-variant/30 px-2 py-0.5 rounded text-outline-variant font-bold">
                  {product.brand}
                </span>

                <img
                  alt={product.name}
                  className="max-h-full max-w-full object-contain mix-blend-screen opacity-90 group-hover:scale-105 transition-transform duration-500 rounded"
                  src={product.image}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product Info */}
              <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-sans font-extrabold text-base text-on-surface tracking-tight group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <span className="font-mono text-[9px] uppercase font-bold text-secondary bg-secondary-container/10 border border-secondary-container/20 px-1.5 py-0.5 rounded">
                      {product.categoryLabel}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Technical Quick Spec Matrix */}
                <div className="grid grid-cols-3 p-3 bg-surface-container-lowest rounded-lg border border-outline-variant/20 gap-2 text-center font-mono">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-outline block">Potencia</span>
                    <span className="text-xs font-bold text-secondary-container">{product.specs.hp}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-outline block">Caudal</span>
                    <span className="text-xs font-bold text-secondary-container">{product.specs.flowRate}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-outline block">Presión</span>
                    <span className="text-xs font-bold text-secondary-container">{product.specs.pressure}</span>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleExpand(product.id)}
                    className="flex-grow py-2 px-3 bg-surface-container-low hover:bg-surface-bright border border-outline-variant/40 rounded font-sans text-xs font-medium text-outline hover:text-on-surface transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Info size={13} />
                    {isExpanded ? 'Ocultar Ficha' : 'Ver Ficha Técnica'}
                  </button>

                  <button
                    onClick={() => onAddProductToCart(product)}
                    disabled={isAdded}
                    className={`flex-grow py-2 px-4 rounded font-sans text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer
                      ${isAdded 
                        ? 'bg-outline-variant/30 text-outline cursor-not-allowed' 
                        : 'bg-secondary-container text-on-secondary hover:shadow-[0_0_12px_rgba(0,219,231,0.4)]'
                      }`}
                  >
                    {isAdded ? (
                      <>
                        <Check size={13} className="text-tertiary" /> Agregado
                      </>
                    ) : (
                      <>
                        <Plus size={13} /> Cotizar
                      </>
                    )}
                  </button>
                </div>

                {/* Quick compare checkbox */}
                <div className="flex items-center justify-between border-t border-outline-variant/10 pt-3 text-[10px] font-mono">
                  <button
                    onClick={() => handleCompareToggle(product.id)}
                    className={`flex items-center gap-1.5 transition-colors font-medium uppercase
                      ${isComparing ? 'text-secondary-container' : 'text-outline hover:text-on-surface'}`}
                  >
                    <input
                      type="checkbox"
                      checked={isComparing}
                      onChange={() => {}} // handled by button click
                      className="accent-secondary h-3 w-3 rounded bg-surface border-outline-variant/30"
                    />
                    {isComparing ? 'Listo para comparar' : 'Comparar Especificaciones'}
                  </button>

                  <span className="text-outline">Marca Original</span>
                </div>
              </div>

              {/* Collapsed Technical Specification Drawer */}
              {isExpanded && (
                <div className="p-5 border-t border-outline-variant/30 bg-surface-container-high-lowest text-left animate-fadeIn flex flex-col gap-4 font-sans">
                  <div>
                    <h4 className="font-sans font-extrabold text-xs text-primary uppercase tracking-wider mb-1.5">Descripción de Proceso de Ingeniería</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {product.longDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    {/* Specs Table */}
                    <div className="flex flex-col gap-1.5 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
                      <h5 className="font-mono text-[10px] uppercase font-bold text-outline border-b border-outline-variant/20 pb-1 mb-1">Parámetros Críticos de Diseño</h5>
                      <div className="flex justify-between font-mono text-[11px]"><span className="text-outline">Voltaje:</span> <span className="text-on-surface">{product.specs.voltage || 'N/A'}</span></div>
                      <div className="flex justify-between font-mono text-[11px]"><span className="text-outline">Enfriamiento:</span> <span className="text-on-surface">{product.specs.cooling || 'N/A'}</span></div>
                      {product.specs.tankVolume && <div className="flex justify-between font-mono text-[11px]"><span className="text-outline">Depósito Tank:</span> <span className="text-on-surface">{product.specs.tankVolume}</span></div>}
                      <div className="flex justify-between font-mono text-[11px]"><span className="text-outline">Dimensiones:</span> <span className="text-on-surface">{product.specs.dimensions || 'N/A'}</span></div>
                    </div>

                    {/* Features List */}
                    <div className="flex flex-col gap-1.5 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
                      <h5 className="font-mono text-[10px] uppercase font-bold text-outline border-b border-outline-variant/20 pb-1 mb-1">Ventajas de Construcción</h5>
                      <ul className="flex flex-col gap-1 text-[11px] list-disc list-inside text-on-surface-variant">
                        {product.features.map((feature, i) => (
                          <li key={i} className="line-clamp-1">{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-3 bg-surface-container-lowest border-l-2 border-secondary rounded text-xs text-on-surface-variant font-medium">
                    📍 <strong className="text-on-surface">Recomendado para:</strong> {product.recommendedFor || 'Industrias y talleres de precisión en general.'}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Comparison Drawer/Tray element */}
      {compareIds.length > 0 && (
        <div className="glass-panel p-6 rounded-xl border border-secondary-container-low/50 bg-surface-container-high/80 mt-6 animate-fadeIn relative flex flex-col gap-4">
          <div className="flex justify-between items-center text-left">
            <div>
              <h3 className="font-sans font-extrabold text-base text-primary flex items-center gap-1.5">
                <TableProperties className="text-secondary" size={18} /> Tabla Comparativa Técnica
              </h3>
              <p className="font-sans text-xs text-on-surface-variant">Analiza métricas de ingeniería lado a lado para optimizar tu adquisición.</p>
            </div>
            <button
              onClick={clearComparison}
              className="text-xs font-mono text-outline hover:text-secondary hover:underline cursor-pointer"
            >
              Limpiar Comparación [x]
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-surface rounded-lg p-2.5 border border-outline-variant/20 items-stretch font-mono">
            {/* Spec Labels Column */}
            <div className="hidden md:flex flex-col justify-around bg-surface-container p-4 rounded text-outline gap-2.5 font-bold uppercase text-[9px]">
              <div>Modelo de Compresor</div>
              <div className="h-[1px] bg-outline-variant/10" />
              <div>Potencia Motor (HP)</div>
              <div className="h-[1px] bg-outline-variant/10" />
              <div>Caudal de Aire (CFM)</div>
              <div className="h-[1px] bg-outline-variant/10" />
              <div>Presión Máxima (PSI)</div>
              <div className="h-[1px] bg-outline-variant/10" />
              <div>Voltajes / Fases</div>
              <div className="h-[1px] bg-outline-variant/10" />
              <div>Eficiencia Energética</div>
            </div>

            {/* Compare elements map */}
            {compareIds.map((pid) => {
              const cpProd = PRODUCTS.find((p) => p.id === pid);
              if (!cpProd) return null;
              return (
                <div key={cpProd.id} className="bg-surface-container-high p-4 rounded text-left flex flex-col gap-2 relative">
                  <div className="font-sans font-extrabold text-sm text-secondary-container border-b border-primary/20 pb-1 mb-1 truncate">
                    {cpProd.name}
                  </div>
                  <div className="flex md:block justify-between text-[11px]"><span className="md:hidden text-outline uppercase text-[8px] font-bold">Potencia:</span> <span className="text-on-surface font-bold">{cpProd.specs.hp}</span></div>
                  <div className="h-[1px] bg-outline-variant/10 hidden md:block" />
                  <div className="flex md:block justify-between text-[11px]"><span className="md:hidden text-outline uppercase text-[8px] font-bold">Caudal:</span> <span className="text-on-surface font-bold">{cpProd.specs.flowRate}</span></div>
                  <div className="h-[1px] bg-outline-variant/10 hidden md:block" />
                  <div className="flex md:block justify-between text-[11px]"><span className="md:hidden text-outline uppercase text-[8px] font-bold">Presión:</span> <span className="text-on-surface font-bold">{cpProd.specs.pressure}</span></div>
                  <div className="h-[1px] bg-outline-variant/10 hidden md:block" />
                  <div className="flex md:block justify-between text-[11px]"><span className="md:hidden text-outline uppercase text-[8px] font-bold">Voltaje:</span> <span className="text-on-surface">{cpProd.specs.voltage || 'N/A'}</span></div>
                  <div className="h-[1px] bg-outline-variant/10 hidden md:block" />
                  <div className="flex md:block justify-between text-[11px]">
                    <span className="md:hidden text-outline uppercase text-[8px] font-bold">Eficiencia:</span> 
                    <span className={cpProd.highEfficiency ? 'text-tertiary-fixed font-bold' : 'text-outline-variant'}>
                      {cpProd.highEfficiency ? 'Alta Clase' : 'Estándar'}
                    </span>
                  </div>
                </div>
              );
            })}

            {compareIds.length === 1 && (
              <div className="bg-surface-container-low border-2 border-dashed border-outline-variant/20 rounded flex flex-col items-center justify-center text-center p-6 text-outline md:col-span-1 min-h-[140px]">
                <HelpCircle className="text-outline-variant animate-pulse mb-1.5" size={24} />
                <p className="text-[10px] font-sans">Selecciona otra máquina del catálogo para habilitar el contraste side-by-side.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
