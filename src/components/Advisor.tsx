import { useState } from 'react';
import { AdvisorState, Product } from '../types';
import { PRODUCTS } from '../data';
import { Zap, ShieldCheck, CheckSquare, Square, RotateCcw, AlertTriangle, Send, Check } from 'lucide-react';

interface AdvisorProps {
  onAddProductToCart: (product: Product) => void;
  onNavigateToTab: (tab: 'catalog' | 'location') => void;
}

const TOOLS_CONSUMPTION = [
  { id: 'impact', label: 'Llave de Impacto de 1/2"', cfm: 8 },
  { id: 'paint', label: 'Pistola de Pintura HVLP', cfm: 12 },
  { id: 'sander', label: 'Lijadora Orbital Neumática', cfm: 15 },
  { id: 'grinder', label: 'Esmeriladora / Pulidora', cfm: 20 },
  { id: 'blow', label: 'Soplete de aire / limpieza', cfm: 4 },
  { id: 'cnc', label: 'Cortadores o Fresadoras CNC', cfm: 35 },
  { id: 'plasma', label: 'Cortadora por Plasma de aire', cfm: 18 },
];

export default function Advisor({ onAddProductToCart, onNavigateToTab }: AdvisorProps) {
  const [step, setStep] = useState(1);
  const [industry, setIndustry] = useState('');
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [specifiedCfm, setSpecifiedCfm] = useState<'calc' | 'direct'>('calc');
  const [directCfm, setDirectCfm] = useState(30);
  const [dutyCycle, setDutyCycle] = useState<'continuous' | 'intermittent' | ''>('');
  const [airPurity, setAirPurity] = useState<'high' | 'medium' | 'low' | ''>('');
  const [addedProductIds, setAddedProductIds] = useState<Record<string, boolean>>({});

  const industries = [
    { id: 'automotriz', label: 'Taller Mecánico / Pintura Automotriz', purity: 'medium', type: 'piston' },
    { id: 'cnc', label: 'Maquinado Industrial / CNC de Mediana Escala', purity: 'medium', type: 'rotativo' },
    { id: 'dentistas', label: 'Laboratorio Dental / Clínica Médica', purity: 'high', type: 'libre-aceite' },
    { id: 'farmacia', label: 'Farmacéutica, Química o Alimentos', purity: 'high', type: 'libre-aceite' },
    { id: 'metal', label: 'Herrería / Sandblast / Procesos Pesados', purity: 'low', type: 'rotativo' },
  ];

  const handleToolToggle = (toolId: string) => {
    if (selectedTools.includes(toolId)) {
      setSelectedTools(selectedTools.filter(id => id !== toolId));
    } else {
      setSelectedTools([...selectedTools, toolId]);
    }
  };

  const getCalculatedCfm = () => {
    const baseCfm = selectedTools.reduce((acc, currentId) => {
      const tool = TOOLS_CONSUMPTION.find(t => t.id === currentId);
      return acc + (tool ? tool.cfm : 0);
    }, 0);
    // Add 25% safety margin factor for air leakages and expandable work
    return Math.round(baseCfm * 1.25);
  };

  const currentCfmValue = specifiedCfm === 'calc' ? getCalculatedCfm() : directCfm;

  const handleReset = () => {
    setStep(1);
    setIndustry('');
    setSelectedTools([]);
    setSpecifiedCfm('calc');
    setDirectCfm(30);
    setDutyCycle('');
    setAirPurity('');
    setAddedProductIds({});
  };

  // Logic to determine recommended category
  const getRecommendation = () => {
    const purityHigh = airPurity === 'high' || industry === 'dentistas' || industry === 'farmacia';
    const continuousUse = dutyCycle === 'continuous';
    const highCfm = currentCfmValue >= 50;

    if (purityHigh) {
      return {
        type: 'libre-aceite',
        title: 'Compresor Scroll Libre de Aceite (ISO Clase 0)',
        badge: 'Pureza Médica y Alimentaria',
        explanation: 'Dado tu giro en el sector de salud, dental o procesamiento de alimentos, la presencia de humedad o vestigios de aceite es inaceptable. Recomendamos una unidad Scroll libre de aceite para asegurar cumplimiento normativo estricto.',
        filteredProducts: PRODUCTS.filter(p => p.type === 'libre-aceite'),
        accessories: ['Secador refrigerativo', 'Filtro coalescente submicrónico de 0.01 micras']
      };
    }

    if (continuousUse || highCfm) {
      return {
        type: 'rotativo',
        title: 'Compresor de Tornillo Rotativo de Alta Eficiencia',
        badge: 'Rendimiento 24/7 Constante',
        explanation: 'Para ciclos continuos de trabajo pesado, o consumos que exceden los 30-40 CFM, los compresores de tornillo rotativo Hertz son insuperables. Ofrecen mayor entrega de aire por HP, operación silenciosa y durabilidad extrema en comparación con el pistón tradicional.',
        filteredProducts: PRODUCTS.filter(p => p.type === 'rotativo'),
        accessories: ['Secador de aire digital', 'Tanque pulmón de 500 litros para amortiguar demanda']
      };
    }

    // Default or lighter setup
    return {
      type: 'piston',
      title: 'Compresor de Pistón de Dos Etapas Heavy Duty',
      badge: 'Confiabilidad y Bajo Costo Mantenimiento',
      explanation: 'Para uso intermitente y operaciones de escala pequeña a mediana, un cabezal lubricado de pistón de dos etapas representa la inversión inicial idónea. Robustez mecánica que puedes reparar fácilmente y alta presión admisible.',
      filteredProducts: PRODUCTS.filter(p => p.type === 'piston'),
      accessories: ['Purgador automático de condensado', 'Filtro regulador de aire para herramientas']
    };
  };

  const rec = getRecommendation();

  const handleCartAdd = (product: Product) => {
    onAddProductToCart(product);
    setAddedProductIds(prev => ({ ...prev, [product.id]: true }));
  };

  return (
    <div className="glass-panel rounded-xl border border-outline-variant/30 overflow-hidden w-full text-left">
      {/* Header bar */}
      <div className="bg-surface-container-highest px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center flex-wrap gap-2">
        <div>
          <h2 className="font-sans font-bold text-lg text-primary">Asesor Neumático Inteligente</h2>
          <p className="font-sans text-xs text-on-surface-variant">Un diagnóstico rápido de ingeniería para calcular tu planta de aire</p>
        </div>
        {step > 1 && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1 bg-surface-container hover:bg-surface-bright text-outline hover:text-primary rounded text-xs font-mono border border-outline-variant/40 transition-colors"
          >
            <RotateCcw size={12} /> Reiniciar
          </button>
        )}
      </div>

      {/* Progress Line */}
      <div className="w-full bg-surface-container h-1 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 bg-gradient-to-r from-primary to-secondary h-full transition-all duration-300"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      <div className="p-6 md:p-8">
        {step === 1 && (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <div>
              <span className="font-mono text-xs text-secondary-container font-medium uppercase tracking-wider block mb-1">Paso 1 de 4</span>
              <h3 className="font-sans font-extrabold text-xl text-on-surface">Selecciona tu Giro de Negocio / Aplicación</h3>
              <p className="font-sans text-sm text-on-surface-variant">El giro define la calidad de purificación exigida por normativas y el desgaste esperado.</p>
            </div>

            <div className="flex flex-col gap-2.5">
              {industries.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => {
                    setIndustry(ind.id);
                    setAirPurity(ind.purity as any);
                    setStep(2);
                  }}
                  className={`w-full text-left p-4 rounded-lg border transition-all flex justify-between items-center group
                    ${industry === ind.id 
                      ? 'border-secondary-container bg-primary-container/10 text-secondary-container' 
                      : 'border-outline-variant/30 hover:border-outline hover:bg-surface-container'
                    }`}
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-sans font-bold text-sm text-on-surface group-hover:text-primary transition-colors">{ind.label}</span>
                    <span className="font-mono text-[10px] text-outline uppercase">
                      Pureza Necesaria: {ind.purity === 'high' ? 'Clase 0 (Libre de Humedad y Aceite)' : ind.purity === 'medium' ? 'Premium (Remoción de polvo y aceite medio)' : 'Estándar'}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-secondary group-hover:translate-x-1 transition-transform">Elegir ➜</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <div>
              <span className="font-mono text-xs text-secondary-container font-medium uppercase tracking-wider block mb-1">Paso 2 de 4</span>
              <h3 className="font-sans font-extrabold text-xl text-on-surface">Tipo de Tracción y Ciclo de Demanda</h3>
              <p className="font-sans text-sm text-on-surface-variant">¿Qué tanto operará el compresor consecutivamente?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setDutyCycle('continuous');
                  setStep(3);
                }}
                className={`p-5 rounded-lg border text-left flex flex-col gap-2.5 relative group transition-all
                  ${dutyCycle === 'continuous'
                    ? 'border-secondary-container bg-primary-container/15'
                    : 'border-outline-variant/30 hover:border-outline hover:bg-surface-container'
                  }`}
              >
                <div className="h-2 w-2 rounded-full bg-secondary-container absolute top-4 right-4 animate-ping" />
                <h4 className="font-sans font-extrabold text-sm text-on-surface group-hover:text-primary transition-colors">Uso Continuo (Líneas Automatizadas)</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Operación de maquinaria CNC, cabinas continuas de sandblast, o bandas transportadoras constantes. El aire se consume de forma indefinida sin pausas prolongadas.
                </p>
                <span className="font-mono text-[10px] text-secondary tracking-widest uppercase mt-2 block">Ideal para Tornillo Rotativo</span>
              </button>

              <button
                onClick={() => {
                  setDutyCycle('intermittent');
                  setStep(3);
                }}
                className={`p-5 rounded-lg border text-left flex flex-col gap-2.5 transition-all group
                  ${dutyCycle === 'intermittent'
                    ? 'border-secondary-container bg-primary-container/15'
                    : 'border-outline-variant/30 hover:border-outline hover:bg-surface-container'
                  }`}
              >
                <h4 className="font-sans font-extrabold text-sm text-on-surface group-hover:text-primary transition-colors">Uso Intermitente (Suministro Corto)</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Las herramientas se utilizan por intervalos cortos (por ejemplo, dados neumáticos de impacto, inflado de llantas, clavadoras para madera). Con pausas prolongadas.
                </p>
                <span className="font-mono text-[10px] text-outline tracking-widest uppercase mt-2 block">Ideal para Pistón</span>
              </button>
            </div>

            <div className="flex justify-between mt-3 font-sans text-xs">
              <button onClick={() => setStep(1)} className="text-outline hover:text-on-surface text-left transition-colors">◀ Regresar</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6 animate-fadeIn">
            <div>
              <span className="font-mono text-xs text-secondary-container font-medium uppercase tracking-wider block mb-1">Paso 3 de 4</span>
              <h3 className="font-sans font-extrabold text-xl text-on-surface">Calculadora de Carga y CFM Requerido</h3>
              <p className="font-sans text-sm text-on-surface-variant">¿Qué herramientas neumáticas vas a conectar al sistema?</p>
            </div>

            {/* Toggle calculation mode */}
            <div className="grid grid-cols-2 p-1 bg-surface-container-lowest rounded-lg border border-outline-variant/40">
              <button
                onClick={() => setSpecifiedCfm('calc')}
                className={`py-2 text-center text-xs font-sans font-semibold rounded-md transition-all
                  ${specifiedCfm === 'calc' ? 'bg-surface-container-high text-primary font-bold' : 'text-outline hover:text-on-surface'}`}
              >
                Sumar por herramientas
              </button>
              <button
                onClick={() => setSpecifiedCfm('direct')}
                className={`py-2 text-center text-xs font-sans font-semibold rounded-md transition-all
                  ${specifiedCfm === 'direct' ? 'bg-surface-container-high text-primary font-bold' : 'text-outline hover:text-on-surface'}`}
              >
                Ingresar CFM Directo
              </button>
            </div>

            {specifiedCfm === 'calc' ? (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-outline">Marca los equipos que trabajarán simultáneamente:</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {TOOLS_CONSUMPTION.map((tool) => {
                    const selected = selectedTools.includes(tool.id);
                    return (
                      <button
                        key={tool.id}
                        onClick={() => handleToolToggle(tool.id)}
                        className={`p-3 rounded-md border flex items-center justify-between text-left transition-all font-sans text-xs
                          ${selected 
                            ? 'border-secondary-container/60 bg-primary-container/10 text-on-surface' 
                            : 'border-outline-variant/30 hover:border-outline hover:bg-surface-container-low'
                          }`}
                      >
                        <div className="flex items-center gap-2">
                          {selected ? (
                            <CheckSquare size={16} className="text-secondary-container" />
                          ) : (
                            <Square size={16} className="text-outline" />
                          )}
                          <span className="font-medium text-on-surface">{tool.label}</span>
                        </div>
                        <span className="font-mono bg-surface-container-lowest px-1.5 py-0.5 rounded text-secondary font-bold">
                          {tool.cfm} CFM
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live total display */}
                <div className="p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-lg flex justify-between items-center mt-3">
                  <div>
                    <span className="text-xs text-outline block">Suma de Consumos:</span>
                    <span className="text-xs font-mono text-outline-variant italic">Incluye factor de seguridad de fugas (25%)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-xl text-secondary-container font-extrabold block">
                      ~ {getCalculatedCfm()} CFM
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 py-4">
                <label className="text-xs font-mono uppercase tracking-wider text-outline">Ingresa la demanda en CFM requerida por tu ingeniería:</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="5"
                    max="300"
                    step="5"
                    value={directCfm}
                    onChange={(e) => setDirectCfm(Number(e.target.value))}
                    className="flex-grow accent-secondary-container h-2 bg-surface-container-lowest rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="w-24 bg-surface-container-lowest border border-outline-variant/30 rounded-lg p-2.5 text-center">
                    <span className="font-mono text-sm font-bold text-secondary-container">{directCfm} CFM</span>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant italic">
                  *Nota: La mayoría de las aplicaciones industriales se clasifican de 15 a 100 CFM. Plantas automotrices robustas o sandblast masivo exceden los 150 CFM.
                </p>
              </div>
            )}

            <div className="flex justify-between items-center mt-3 font-sans text-xs">
              <button onClick={() => setStep(2)} className="text-outline hover:text-on-surface transition-colors">◀ Regresar</button>
              <button
                onClick={() => setStep(4)}
                className="py-2 px-5 bg-secondary-container text-on-secondary hover:shadow-[0_0_15px_rgba(0,219,231,0.5)] transition-all rounded font-bold uppercase tracking-wider text-xs flex items-center gap-1.5"
              >
                Generar Diagnóstico de Planta ➜
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col gap-6 animate-fadeIn">
            {/* Header Result */}
            <div className="p-4 bg-primary-container/10 border border-secondary-container/40 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <Zap size={120} className="text-secondary-container" />
              </div>
              <span className="font-mono text-[9px] uppercase bg-secondary-container/20 text-secondary border border-secondary/30 px-2 py-0.5 rounded-full font-bold">
                {rec.badge}
              </span>
              <h3 className="font-sans font-extrabold text-lg text-on-surface mt-2 mb-1">
                Recomendación: {rec.title}
              </h3>
              <p className="font-sans text-xs text-on-surface-variant leading-relaxed max-w-[95%]">
                {rec.explanation}
              </p>
            </div>

            {/* Core Specs diagnosed */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
                <span className="text-[10px] font-mono text-outline block uppercase">Flujo Estimado</span>
                <span className="font-mono text-sm font-bold text-secondary-container">{currentCfmValue} CFM</span>
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
                <span className="text-[10px] font-mono text-outline block uppercase">Presión Recomendada</span>
                <span className="font-mono text-sm font-bold text-secondary-container">
                  {rec.type === 'piston' ? '175 PSI Max' : '115 - 145 PSI'}
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
                <span className="text-[10px] font-mono text-outline block uppercase">Ciclo de Tracción</span>
                <span className="font-mono text-sm font-bold text-secondary-container capitalize">
                  {dutyCycle === 'continuous' ? 'Continuo 100%' : 'Intermitente ≤ 70%'}
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
                <span className="text-[10px] font-mono text-outline block uppercase">Exigencia Humedad</span>
                <span className="font-mono text-sm font-bold text-secondary-container capitalize">
                  {airPurity === 'high' ? 'Clase 0 Absoluta' : 'Tratado con secador'}
                </span>
              </div>
            </div>

            {/* Recommended Products Match list */}
            <div className="flex flex-col gap-3 mt-2">
              <h4 className="font-sans font-bold text-sm text-on-surface flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-tertiary" /> Modelos sugeridos para tu planta:
              </h4>

              <div className="flex flex-col gap-3">
                {rec.filteredProducts.map((prod) => {
                  const alreadyAdded = addedProductIds[prod.id];
                  return (
                    <div 
                      key={prod.id} 
                      className="p-4 bg-surface-container rounded-lg border border-outline-variant/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-outline transition-colors"
                    >
                      <div className="flex gap-3 items-center">
                        <img 
                          alt={prod.name} 
                          className="h-14 w-14 object-cover rounded bg-surface-container-lowest p-1" 
                          src={prod.image} 
                        />
                        <div className="text-left">
                          <h5 className="font-sans font-bold text-sm text-on-surface">{prod.name}</h5>
                          <p className="font-mono text-[10px] text-outline">Rango: {prod.specs.hp} / Suministro: {prod.specs.flowRate}</p>
                        </div>
                      </div>

                      <div className="flex gap-2 w-full sm:w-auto self-stretch sm:self-auto justify-end">
                        <button
                          onClick={() => handleCartAdd(prod)}
                          disabled={alreadyAdded}
                          className={`flex-grow sm:flex-none py-1.5 px-3 rounded text-[11px] font-sans font-bold transition-all flex items-center justify-center gap-1 cursor-pointer
                            ${alreadyAdded 
                              ? 'bg-outline-variant/30 text-outline cursor-not-allowed' 
                              : 'bg-secondary-container text-on-secondary hover:shadow-[0_0_10px_rgba(0,219,231,0.4)]'
                            }`}
                        >
                          {alreadyAdded ? (
                            <>
                              <Check size={12} className="text-tertiary" /> Agregado
                            </>
                          ) : (
                            'Agregar a Cotización'
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Essential Treatment systems note */}
            <div className="p-3.5 bg-surface-container-low border-l-4 border-amber-500 rounded-r-lg flex gap-3 text-xs leading-relaxed text-on-surface-variant">
              <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={16} />
              <div className="text-left">
                <span className="font-sans font-semibold text-on-surface block mb-0.5">Complemento Crítico de Tratamiento:</span>
                Como tu necesidad requiere cuidado de humedad para {industry === 'automotriz' ? 'brillo sin burbujas en pintura' : 'seguridad contra bacterias/Procesos'}, se recomienda emparejar el equipo con un <strong className="text-on-surface">Secador de Aire Carroll refrigerativo</strong> y filtros coalescentes grado microbiológico.
              </div>
            </div>

            {/* Back action */}
            <div className="flex flex-col sm:flex-row gap-3 pt-3 items-center justify-between font-sans text-xs">
              <button onClick={() => setStep(3)} className="text-outline hover:text-on-surface transition-colors order-2 sm:order-1">◀ Modificar Consumos</button>
              
              <div className="flex gap-2 w-full sm:w-auto order-1 sm:order-2">
                <button
                  onClick={() => onNavigateToTab('catalog')}
                  className="flex-grow sm:flex-none py-2 px-4 rounded border border-outline-variant hover:border-outline text-outline hover:text-on-surface font-semibold text-center transition-colors"
                >
                  Explorar Todo el Catálogo
                </button>
                <a
                  href={`https://wa.me/524771361031?text=Hola,%20hice%20el%20diagn%C3%B3stico%20neum%C3%A1tico.%20Mi%20planta%20diagnostica%20aprox%20${currentCfmValue}%20CFM,%20giro%20${industry}%20y%20ciclo%20${dutyCycle}.%20Me%20interesa%20recibir%20cotizaci%C3%B3n%20formal.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow sm:flex-none inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded bg-tertiary text-on-tertiary font-bold hover:shadow-[0_0_15px_rgba(42,229,0,0.5)] transition-all uppercase text-[10px] font-mono tracking-wider text-center"
                >
                  <Send size={11} /> Enviar Asesoría a WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
