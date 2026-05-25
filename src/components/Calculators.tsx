import { useState } from 'react';
import { HelpCircle, Sparkles, Database, Calculator, Activity, ArrowRightLeft } from 'lucide-react';

export default function Calculators() {
  const [activeCalc, setActiveCalc] = useState<'tank' | 'power'>('tank');

  // Tank Calculation State
  const [cfm, setCfm] = useState(60);
  const [pMax, setPMax] = useState(120);
  const [pMin, setPMin] = useState(100);
  const [cycleTime, setCycleTime] = useState(60); // seconds

  // Power Calculation State
  const [targetCfm, setTargetCfm] = useState(100);
  const [targetPsi, setTargetPsi] = useState(125);
  const [isCfmToHp, setIsCfmToHp] = useState(true);
  const [inputHp, setInputHp] = useState(15);

  // Sizing Formula: Tank Volume (Gallons) = (CFM * 14.7 * (CycleTime / 60)) / (PMax - PMin)
  const calculateTankVolumeGallons = () => {
    const deltaP = Math.max(1, pMax - pMin);
    const timeMin = cycleTime / 60;
    const gallons = (cfm * 14.7 * timeMin) / deltaP;
    return Math.round(gallons);
  };

  const calculatedGallons = calculateTankVolumeGallons();
  const calculatedLiters = Math.round(calculatedGallons * 3.78541);

  // Power Estimation Formula:
  // Standard screw compressors yield approx 4 CFM per HP at 100-125 PSI (efficiency approx 3.6 - 4.2 CFM/HP)
  // At higher pressure like 175 PSI, it drops to ~3.2 CFM per HP.
  const calculatePowerNeeded = () => {
    let cfmPerHp = 4.0;
    if (targetPsi > 150) cfmPerHp = 3.2;
    else if (targetPsi > 120) cfmPerHp = 3.7;
    
    if (isCfmToHp) {
      const hp = targetCfm / cfmPerHp;
      const kw = hp * 0.7457;
      return { hp: Math.round(hp * 10) / 10, kw: Math.round(kw * 10) / 10 };
    } else {
      const flow = inputHp * cfmPerHp;
      return { flow: Math.round(flow) };
    }
  };

  const powerResults = calculatePowerNeeded();

  return (
    <div className="flex flex-col gap-6 w-full text-left">
      <div>
        <h2 className="font-sans font-extrabold text-2xl text-primary mb-1">Calculadoras Técnicas de Neumática</h2>
        <p className="font-sans text-sm text-on-surface-variant">
          Herramientas profesionales de preventa técnica para calcular las especificaciones físicas de tu red de aire comprimido.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="flex gap-2 p-1 bg-surface-container-lowest border border-outline-variant/30 rounded-lg w-full sm:w-fit self-start">
        <button
          onClick={() => setActiveCalc('tank')}
          className={`px-4 py-2 rounded font-sans text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
            ${activeCalc === 'tank' 
              ? 'bg-primary-container text-secondary-container shadow-inner' 
              : 'text-outline hover:text-on-surface'
            }`}
        >
          <Database size={14} className="text-secondary" />
          Dimensionar Tanque Depósito
        </button>
        <button
          onClick={() => setActiveCalc('power')}
          className={`px-4 py-2 rounded font-sans text-xs font-bold transition-all flex items-center gap-2 cursor-pointer
            ${activeCalc === 'power' 
              ? 'bg-primary-container text-secondary-container shadow-inner' 
              : 'text-outline hover:text-on-surface'
            }`}
        >
          <Activity size={14} className="text-secondary" />
          Estimar HP / kW Eléctricos
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Active Calculator Inputs */}
        <div className="lg:col-span-7 bg-surface-container rounded-xl p-5 md:p-6 border border-outline-variant/30 flex flex-col gap-5">
          {activeCalc === 'tank' ? (
            <div className="flex flex-col gap-5 animate-fadeIn">
              <div className="flex items-center gap-2">
                <Calculator className="text-secondary-container" size={18} />
                <h3 className="font-sans font-extrabold text-base text-on-surface">Cálculo de Volumen de Almacenamiento</h3>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Un volumen de tanque receptor estable evita que el motor transicione constantemente entre marcha y reposo, ahorrando consumo de corriente de arranque y estabilizando la presión de tus pistones automáticos.
              </p>

              {/* Slider Input 1 */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-sans">
                  <span className="text-outline">Flujo Libre del Compresor:</span>
                  <span className="font-mono text-secondary-container font-semibold">{cfm} CFM</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={cfm}
                  onChange={(e) => setCfm(Number(e.target.value))}
                  className="accent-secondary h-1.5 bg-surface-container-lowest rounded-lg cursor-pointer"
                />
              </div>

              {/* Slider Input 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-outline">Presión de Desconexión (Apagado):</span>
                    <span className="font-mono text-secondary font-semibold">{pMax} PSI</span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="180"
                    step="5"
                    value={pMax}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setPMax(val);
                      if (val <= pMin) setPMin(val - 10);
                    }}
                    className="accent-secondary h-1.5 bg-surface-container-lowest rounded-lg cursor-pointer"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-outline">Presión de Conexión (Encendido):</span>
                    <span className="font-mono text-secondary font-semibold">{pMin} PSI</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    step="5"
                    value={pMin}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setPMin(Math.min(val, pMax - 5));
                    }}
                    className="accent-secondary h-1.5 bg-surface-container-lowest rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Slider Input 3 */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-sans">
                  <span className="text-outline">Ciclo de Reposo del Motor Deseado:</span>
                  <span className="font-mono text-secondary font-semibold">{cycleTime} Segundos</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="120"
                  step="5"
                  value={cycleTime}
                  onChange={(e) => setCycleTime(Number(e.target.value))}
                  className="accent-secondary h-1.5 bg-surface-container-lowest rounded-lg cursor-pointer"
                />
                <span className="text-[10px] text-outline italic">
                  * 60 segundos es el estándar ideal para preservar la vida útil del arrancador magnético de motores trifásicos.
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5 animate-fadeIn">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Calculator className="text-secondary-container" size={18} />
                  <h3 className="font-sans font-extrabold text-base text-on-surface">Energía Consumida y FAD Físico</h3>
                </div>
                <button
                  onClick={() => setIsCfmToHp(!isCfmToHp)}
                  className="p-1 px-2.5 bg-surface-container-lowest hover:bg-surface-bright rounded text-[10px] font-mono border border-outline-variant/30 text-outline hover:text-secondary hover:border-secondary transition-all flex items-center gap-1.5"
                >
                  <ArrowRightLeft size={10} /> Alternar Conversión
                </button>
              </div>

              {isCfmToHp ? (
                <div className="flex flex-col gap-5">
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Escribe o desliza los CFM requeridos en tu planta, y estimaremos qué caballaje de motor HP y kilowatt continuo nominal se requiere a una presión específica.
                  </p>

                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs font-sans">
                      <span className="text-outline">Demanda de Flujo Objetivo:</span>
                      <span className="font-mono text-secondary-container font-semibold">{targetCfm} CFM</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="400"
                      step="5"
                      value={targetCfm}
                      onChange={(e) => setTargetCfm(Number(e.target.value))}
                      className="accent-secondary h-1.5 bg-surface-container-lowest rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs font-sans">
                      <span className="text-outline">Presión de Operación en Línea:</span>
                      <span className="font-mono text-secondary font-semibold">{targetPsi} PSI</span>
                    </div>
                    <div className="flex gap-2.5 mt-1.5">
                      {[100, 115, 125, 175].map((psi) => (
                        <button
                          key={psi}
                          onClick={() => setTargetPsi(psi)}
                          className={`flex-grow py-1.5 px-3 font-mono text-xs font-bold rounded border transition-all
                            ${targetPsi === psi 
                              ? 'bg-secondary-container/20 border-secondary text-secondary' 
                              : 'border-outline-variant/30 text-outline hover:text-on-surface hover:bg-surface-container-low'
                            }`}
                        >
                          {psi} PSI
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Si ya cuentas con un motor de cierto caballaje (HP), desliza su capacidad y te diremos cuántos CFM estimamos que puede producir para tus herramientas neumáticas.
                  </p>

                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs font-sans">
                      <span className="text-outline">Potencia Nominal del Motor:</span>
                      <span className="font-mono text-secondary-container font-semibold">{inputHp} HP</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="150"
                      step="5"
                      value={inputHp}
                      onChange={(e) => setInputHp(Number(e.target.value))}
                      className="accent-secondary h-1.5 bg-surface-container-lowest rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs font-sans">
                      <span className="text-outline">Presión de Trabajo:</span>
                      <span className="font-mono text-secondary font-semibold">{targetPsi} PSI</span>
                    </div>
                    <div className="flex gap-2.5 mt-1.5">
                      {[100, 115, 125, 175].map((psi) => (
                        <button
                          key={psi}
                          onClick={() => setTargetPsi(psi)}
                          className={`flex-grow py-1.5 px-3 font-mono text-xs font-bold rounded border transition-all
                            ${targetPsi === psi 
                              ? 'bg-secondary-container/20 border-secondary text-secondary' 
                              : 'border-outline-variant/30 text-outline'
                            }`}
                        >
                          {psi} PSI
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Technical Result Card */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-surface-container-lowest rounded-xl p-5 border border-secondary-container/30 relative overflow-hidden hud-border flex flex-col gap-4 fill-surface justify-between h-full">
            <div className="absolute top-2 right-2 animate-pulse">
              <Sparkles className="text-secondary/20" size={32} />
            </div>

            <div className="text-left">
              <span className="font-mono text-[9px] uppercase tracking-wider bg-secondary-container/15 text-secondary px-2 py-0.5 rounded border border-secondary/25">
                Lectura de Ingeniería Relativa
              </span>
              <h4 className="font-sans font-extrabold text-sm text-on-surface mt-2">Especificaciones Estimadas Recomendadas:</h4>
            </div>

            {activeCalc === 'tank' ? (
              <div className="flex flex-col gap-3 py-2 text-left">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-outline block">Volumen Teórico</span>
                  <div className="font-mono text-2xl font-extrabold text-secondary-container">
                    {calculatedGallons} <span className="text-xs font-sans font-medium text-outline">Galones (ASME US)</span>
                  </div>
                </div>

                <div className="h-[1px] bg-outline-variant/20" />

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-outline block">Capacidad Métrica Equivalente</span>
                  <div className="font-mono text-2xl font-extrabold text-secondary">
                    {calculatedLiters} <span className="text-xs font-sans font-medium text-outline">Litros Reales</span>
                  </div>
                </div>

                <div className="h-[1px] bg-outline-variant/20" />

                <div className="p-3 rounded bg-surface border border-outline-variant/30 text-xs text-on-surface-variant leading-relaxed">
                  💡 <span className="font-semibold text-on-surface">Recomendación comercial:</span> En México, la capacidad estándar más cercana a tu cálculo es el de <strong className="text-secondary font-mono">{calculatedLiters > 500 ? '1000 Litros' : '500 Litros'}</strong> con certificado oficial de pruebas hidrostáticas ASME.
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 py-2 text-left">
                {isCfmToHp ? (
                  <>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-outline block">Potencia de Motor Sugerida</span>
                      <div className="font-mono text-3xl font-extrabold text-secondary-container text-shadow">
                        {powerResults.hp} <span className="text-xs font-sans font-medium text-outline">HP (Caballos de Fuerza)</span>
                      </div>
                    </div>

                    <div className="h-[1px] bg-outline-variant/20" />

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-outline block">Consumo Eléctrico Continuo aproximado</span>
                      <div className="font-mono text-2xl font-extrabold text-secondary">
                        {powerResults.kw} <span className="text-xs font-sans font-medium text-outline">kW continuos</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-outline block">Entrega de Volumen Estimada (FAD)</span>
                      <div className="font-mono text-3xl font-extrabold text-secondary-container">
                        {powerResults.flow} <span className="text-xs font-sans text-medium text-outline">CFM libres continuos</span>
                      </div>
                    </div>

                    <div className="h-[1px] bg-outline-variant/20" />

                    <div className="p-3 bg-surface border border-outline-variant/40 rounded text-xs text-on-surface-variant leading-relaxed">
                      Este caudal permite alimentar simultáneamente un juego de {Math.floor((powerResults.flow || 0) / 10)} herramientas de pintura o llaves de impacto de 10 CFM de consumo promedio.
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Direct advice row */}
            <div className="mt-2 text-xs text-left">
              <a
                href={`https://wa.me/524771361031?text=Hola%20TB%20Neum%C3%A1tica,%20us%C3%A9%20sus%20calculadoras%20técnicas%20y%20necesito%20cotizar%20un%20compresor%20para%20un%20sistema%20de%20${activeCalc === 'tank' ? `${cfm} CFM con tanque de aprox ${calculatedLiters} Litros` : `${targetCfm} CFM`}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center block py-2.5 px-4 rounded bg-tertiary-container/30 border border-tertiary-container hover:bg-tertiary-container/55 text-tertiary font-bold uppercase text-[10px] tracking-wider transition-all cursor-pointer"
              >
                Preguntar por tuberías y acoples directos ➜
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
