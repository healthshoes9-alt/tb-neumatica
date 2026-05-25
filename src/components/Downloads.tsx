import { useState } from 'react';
import { 
  FileText, 
  Search, 
  Download, 
  Filter, 
  CheckCircle, 
  FileDown, 
  ExternalLink,
  BookOpen,
  Cpu,
  ShieldCheck,
  Award,
  Clock
} from 'lucide-react';

interface DownloadItem {
  id: string;
  title: string;
  category: 'catalogs' | 'manuals' | 'certifications' | 'guides';
  brand?: 'Hertz' | 'Silverline' | 'Carroll' | 'TB';
  version: string;
  fileSize: string;
  format: 'PDF' | 'TXT';
  downloadsCount: number;
  description: string;
  content: string; // real content dynamically downloaded as a file
}

const DOWNLOAD_DATABASE: DownloadItem[] = [
  {
    id: 'hertz-general-2026',
    title: 'Catálogo General Hertz Kompressoren 2026',
    category: 'catalogs',
    brand: 'Hertz',
    version: 'v4.2',
    fileSize: '24.5 MB',
    format: 'PDF',
    downloadsCount: 1245,
    description: 'Catálogo de compresores rotativos de tornillo (Serie HSE, HVD), secadores refrigerativos y filtros coalescentes con especificaciones de flujo (CFM/m3/min) y potencias (HP/kW).',
    content: `TB NEUMÁTICA - CERTIFIED PARTNER HERTZ KOMPRESSOREN
======================================================
DOCUMENTO: Catálogo General Hertz Kompressoren 2026 (Resumen Técnico)
VERSIÓN: v4.2 | CERTIFICACIÓN: ISO 9001, ISO 14001, CE

1. COMPRESORES DE TORNILLO ROTATIVO SERIE HSE (Arranque Suave)
--------------------------------------------------------------
* Hertz HSE 10: 10 HP | 7.5 kW | 38 CFM @ 115 PSI | Conexión 3/4" NPT
* Hertz HSE 15: 15 HP | 11 kW | 58 CFM @ 115 PSI | Conexión 3/4" NPT
* Hertz HSE 20: 20 HP | 15 kW | 82 CFM @ 115 PSI | Conexión 1" NPT
* Hertz HSE 30: 30 HP | 22 kW | 125 CFM @ 115 PSI | Conexión 1" NPT
* Hertz HSE 50: 50 HP | 37 kW | 210 CFM @ 115 PSI | Conexión 1-1/2" NPT

2. COMPRESORES CON INVERSOR DE VELOCIDAD SERIE HVD (Ahorro de Energía)
----------------------------------------------------------------------
* Hertz HVD 20: 20 HP | Ajuste 25-86 CFM basado en demanda de presión real. Responde a picos de planta con modulación por variador Danfoss. Un ahorro del 35% de electricidad.
* Hertz HVD 50: 50 HP | Ajuste 65-215 CFM.
* Hertz HVD 100: 100 HP | Ajuste 120-430 CFM.

3. TRATAMIENTO DE AIRE COMPRIMIDO (Secadores de Refrigeración)
--------------------------------------------------------------
* Secador Hertz HRD 40: Capacidad 40 CFM, Punto de rocío de +3°C, gas refrigerante R134a ecológico.
* Secador Hertz HRD 100: Capacidad 100 CFM.
* Filtros coalescentes grado H (0.1 micrón) y grado S (0.01 micrón) para retención de aerosoles de aceite.

Para cotizaciones formales y soporte técnico de instalación, contáctenos en TB Neumática Matriz León Gto. al +52 477 136 1031 o ventas@tbneumatica.com.`
  },
  {
    id: 'silverline-manual-piston',
    title: 'Manual de Mantenimiento y Servicio Compresores de Pistón Silverline',
    category: 'manuals',
    brand: 'Silverline',
    version: 'v2.1',
    fileSize: '7.6 MB',
    format: 'PDF',
    downloadsCount: 890,
    description: 'Manual de mantenimiento de compresores de pistón de hierro vaciado. Intervalos de cambio de lubricante, tensión de bandas, calibración de válvulas de seguridad e inspección periódica de purga.',
    content: `MANUAL DE MANTENIMIENTO PREVENTIVO - COMPRESORES DE PISTÓN SILVERLINE
========================================================================
Suministrado por TB Neumática | Especialistas en Aire Comprimido Industrial

Este documento contiene las pautas esenciales para maximizar la vida útil de su compresor con cabezal de hierro fundido de baja revolución.

PUNTOS CLAVE DE REVISIÓN Y MANTENIMIENTO:
-----------------------------
1. CONTROL DE ACEITE (Semanal)
   * Utilice aceite mineral de alta calidad ISO 100 para compresores recíprocos (No automotriz).
   * Verifique el nivel de aceite mediante la mirilla de cristal. El nivel debe mantenerse justo al centro del círculo rojo.
   * Realice el primer cambio de aceite tras las primeras 50 horas de operación iniciales, y posteriormente cada 500 horas de trabajo continuo o 3 meses.

2. PURGA DE CONDENSADO DEL TANQUE (Diaria - ¡Crítica!)
   * Abra la válvula de purga de bola ubicada en la sección inferior del tanque para evacuar el agua condensada generada por la compresión térmica.
   * La falta de purga reduce la capacidad del tanque, acelera la oxidación interna del metal y daña herramientas neumáticas instaladas.

3. FILTRO DE AIRE (Mensual)
   * Retire el elemento filtrante de papel o esponja del silenciador de admisión. Sopletee con aire de adentro hacia afuera o reemplace si presenta saturación por polvo.

4. TENSIÓN DE BANDAS (Mensual)
   * Una banda floja patina y reduce drásticamente las RPM de compresión. Una banda excesivamente tensa acelera el desgaste físico de los baleros del motor y del cigüeñal del cabezal. Debe tener una flexión de 1.5 cm bajo presión moderada de un dedo.

Para refacciones originales Silverline (pistones, anillos, empaques, interruptores de presión Condor de Alemania) contacte con TB Neumática León, Gto.`
  },
  {
    id: 'certificado-tanques-asme',
    title: 'Certificado de Cumplimiento ASME Sección VIII Div 1 para Recipientes',
    category: 'certifications',
    brand: 'Carroll',
    version: '2026-N',
    fileSize: '1.5 MB',
    format: 'PDF',
    downloadsCount: 1420,
    description: 'Certificado de estampa ASME "U" y NOM aplicable a tanques de almacenamiento de aire comprimido Carroll de 300, 500 y 1000 Litros. Requisito indispensable para inspecciones de la STPS.',
    content: `CERTIFICADO DE CUMPLIMIENTO DEL FABRICANTE (MOCK REGISTRATION DOCUMENT)
=========================================================================
DOCUMENTO DE VALIDEZ DE DISEÑO PARA RECIPIENTES A PRESIÓN - ESTAMPA ASME 'U'
CONFORME A LA NORMA INTERNACIONAL ASME SECCIÓN VIII DIVISIÓN 1 & NOM-020-STPS

FABRICANTE AUTORIZADO: TANQUES CARROLL DE MÉXICO
DISTRIBUIDOR OFICIAL DE SERVICIO: TB NEUMÁTICA LEÓN

DATOS NOMINALES DE CÉDULA:
--------------------------
* Presión de Diseño Máxima: 200 PSI / 13.8 Bar
* Temperatura de Operación Máxima: 250°F / 121°C
* Temperatura de Operación Mínima: -20°F / -29°C
* Factor de Eficiencia de Soldadura (Radiografiada): E=1.00 (Total)
* Estándar Higiénico y Seguridad de Válvula de Alivio: Tarada a 150 PSI con ensamble de alivio calibrado.
* Espesores de Placa Certificados: Tapas esféricas calibre 5/16", Cuerpo cilíndrico calibre 1/4" de acero estructural ASTM A516 Grado 70 para alta presión.

Este documento acredita que todos los recipientes suministrados por TB Neumática e identificados con su respectiva placa de latón soldada al tanque cumplen con las especificaciones de pruebas hidrostáticas a 1.3 veces la presión de diseño máximo.

Indispensable presentar este certificado para aprobación de funcionamiento de recipientes Categoría III ante inspectores de la STPS (Secretaría del Trabajo y Previsión Social).`
  },
  {
    id: 'tb-guia-fugas-redes',
    title: 'Guía Avanzada de Detección de Fugas e Instalación de Redes Loop',
    category: 'guides',
    brand: 'TB',
    version: 'v3.5',
    fileSize: '2.1 MB',
    format: 'PDF',
    downloadsCount: 2110,
    description: 'Guía de ingeniería redactada por nuestros especialistas de TB Neumática. Diseñada para calcular pérdidas financieras por fugas, pérdidas por fricción neumática y configuración correcta de la red principal de tubería en anillo.',
    content: `GUÍA TÉCNICA DE INSTALACIÓN Y EFICIENCIA EN REDES COMPRIMIDAS
===========================================================
Desarrollada por el Equipo de Ingeniería de Aplicación de TB Neumática León

1. ESTIMACIÓN DEL COSTO FINANCIERO DE LAS FUGAS DE AIRE:
   Una fuga constante representa una sangría invisible para su economía. Basado en operación a 100 PSI con costo eléctrico promedio de $2.50 MXN por kWh:
   * Fuga de 1/64" (0.4 mm): Pierde 0.4 CFM | Costo mensual estimado: $240 MXN
   * Fuga de 1/32" (0.8 mm): Pierde 1.6 CFM | Costo mensual estimado: $960 MXN
   * Fuga de 1/16" (1.6 mm): Pierde 6.5 CFM | Costo mensual estimado: $3,900 MXN
   * Fuga de 1/8" (3.17 mm): Pierde 26.0 CFM| Costo mensual estimado: $15,600 MXN
   * Fuga de 1/4" (6.35 mm): Pierde 104.0 CFM| Costo mensual estimado: $62,400 MXN (Equivale al flujo TOTAL de un compresor de 25 HP desperdiciado al aire libre).

2. EL DISEÑO EN "ANILLO CERRADO" (LOOP SYSTEM):
   * Siempre evite ramificaciones lineales de una sola tubería para plantas grandes.
   * Realice la red de distribución en un circuito cerrado de "Anillo" (Loop). Esto permite equilibrar el flujo, ya que el aire viaja en dos direcciones simultáneas reduciendo la caída de presión a la mitad.
   * La tubería principal debe tener una velocidad de diseño de flujo menor a 6 m/s para prevenir turbulencias físicas perjudiciales.

3. CUELLOS DE CISNE (GOOSE NECK TEES):
   * Las derivaciones secundarias hacia puestos de trabajo deben tomarse desde la parte SUPERIOR de la tubería principal (en forma de "U" invertida o cuello de cisne) y no por abajo.
   * Esto previene que el condensado remanente y los restos de humedad líquida caigan directamente en sus pistones o herramientas neumáticas, enviando el agua al final de la línea hacia colectores de drenado específicos del taller.

4. MATERIAL DE RED RECOMENDADO:
   * Aluminio Neumático Modular (Sistemas Parker Transair o similar): Máxima eficiencia energética, nula fricción, libre de oxidación interna.
   * PPR (Termofusión Neumática verde de pared gruesa de polipropileno copolímero): Excelente balance costo-beneficio, sin corrosión.
   * EVITE usar mangueras flexibles largas o tubería de hierro galvanizado oxidable que obstruya sus boquillas de sopleteo.

Si desea un plano formal 3D de su planta, contáctenos en TB Neumática al +52 477 136 1031.`
  },
  {
    id: 'tb-diametros-caida-presion',
    title: 'Tabla de Selección de Diámetros de Tubería y Caída de Presión',
    category: 'guides',
    brand: 'TB',
    version: 'v1.8',
    fileSize: '1.2 MB',
    format: 'PDF',
    downloadsCount: 1530,
    description: 'Tabla e instrucciones para emparejar la distancia total de su red (metros) con el flujo CFM del compresor para seleccionar el diámetro interno nominal idóneo de tubería (PPR, Aluminio o Cobre).',
    content: `TABLA DE DIÁMETROS RECOMENDADOS DE TUBERÍA PARA PREVENCIÓN DE CAÍDAS DE PRESIÓN
=============================================================================
Un servicio técnico de TB Neumática León | Expertos en Termofusión y Aluminio

Para asegurar que la caída de presión entre el tanque de su compresor y el punto de uso más lejano sea MENOR a 1.5 PSI, seleccione el diámetro mínimo requerido:

DISTANCIA TOTAL DE RED (Lineas de tubería en metros)
-----------------------------------------------------

Compresor (HP) / Flujo (CFM) | 25 m     | 50 m     | 100 m    | 200 m    | 500 m
-----------------------------------------------------------------------------
10 HP (40 CFM)               | 3/4"     | 1"       | 1"       | 1-1/4"   | 1-1/2"
15 HP (60 CFM)               | 1"       | 1"       | 1-1/4"   | 1-1/4"   | 1-1/2"
20 HP (85 CFM)               | 1"       | 1-1/4"   | 1-1/4"   | 1-1/2"   | 2"
30 HP (125 CFM)              | 1-1/4"   | 1-1/4"   | 1-1/2"   | 1-1/2"   | 2"
50 HP (210 CFM)              | 1-1/2"   | 1-1/2"   | 2"       | 2"       | 2-1/2"
100 HP (430 CFM)             | 2"       | 2"       | 2"       | 2-1/2"   | 3"

REGLAS DE INSTALACIÓN:
* El diámetro de salida del compresor NO siempre define el tamaño de la tubería principal de la planta. Si tiene un tramo de 150 metros de largo, incremente el diámetro de la rama principal sustancialmente para amortiguar el roce del flujo.
* Cada codo de 90° agrega una longitud de fricción equivalente a 0.5 - 1.5 metros de tubería recta del mismo tamaño. Use codos de caída amplia o mangueras antivibración flexibles en curvas cerradas para mejorar.

Consulte a su asesor especializado al +52 477 136 1031 para un análisis dinámico.`
  },
  {
    id: 'silverline-catalogo-cabezales',
    title: 'Ficha Técnica Cabezales Reciprocantes de Hierro Vaciado Silverline',
    category: 'catalogs',
    brand: 'Silverline',
    version: 'v2.4',
    fileSize: '5.1 MB',
    format: 'PDF',
    downloadsCount: 710,
    description: 'Manual dimensional y especificaciones para cabezales de repuesto Silverline de 2 HP hasta 15 HP de baja revolución para talleres y procesos industriales intermitentes.',
    content: `FICHAS DE CABEZALES DE HIERRO VACIADO SILVERLINE INDESTRUCTIBLES
====================================================================
Importado y Suministrado por TB Neumática León, Guanajuato

Modelos y dimensiones de cabezales para compresores de pistón comerciales:

1. CABEZAL SILVERLINE SL-2HP (Baja Presión - Monofásico / Trifásico)
   * Caballos sugeridos: 2 HP (1.5 kW)
   * Cilindros: 2 en línea de hierro Gris
   * CFM Recomendado: 8.5 CFM @ 115 PSI
   * RPM de polea recomendada: 900 RPM (Excelente enfriamiento)
   * Volumen de cárter de aceite: 0.6 Litros

2. CABEZAL SILVERLINE SL-5HP (Baja y Alta Presión)
   * Caballos sugeridos: 5 HP (3.7 kW)
   * Configuración: V-Bicilíndrico alta eficiencia física
   * CFM Recomendado: 18 CFM @ 115 PSI (Baja) / 14.5 CFM @ 175 PSI (Alta)
   * RPM de polea recomendada: 850 RPM
   * Volumen de cárter de aceite: 1.1 Litros

3. CABEZAL INDUSTRIAL SILVERLINE SL-10HP (Tricilíndrico W)
   * Caballos sugeridos: 10 HP (7.5 kW)
   * Configuración: 3 cilindros en "W" para dispersión refrigerante total
   * CFM Recomendado: 36 CFM @ 115 PSI / 30 CFM @ 175 PSI
   * RPM de polea sugerida: 750 RPM
   * Peso neto del cabezal físico: 65 kg de hierro colado pesado.

Reemplace su cabezal dañado para reactivar su compresor de pistón con piezas originales. Garantía de 1 año directamente con TB Neumática Guanajuato.`
  }
];

export default function Downloads() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

  const filteredItems = DOWNLOAD_DATABASE.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (item.brand && item.brand.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleDownload = (item: DownloadItem) => {
    // Generate a beautiful engineering-grade text file that mimics a genuine specifications sheet download
    const blob = new Blob([item.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Convert title to a web-safe slug name
    const safeFileName = item.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '.txt';

    link.download = safeFileName;
    document.body.appendChild(link);
    link.click();
    
    // Cleanup temporary resources
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Show visual confirmation on the specific download card
    setDownloadSuccessId(item.id);
    setTimeout(() => {
      setDownloadSuccessId(null);
    }, 4000);
  };

  const categories = [
    { id: 'all', label: 'Todos los Archivos' },
    { id: 'catalogs', label: 'Catálogos Tecnológicos' },
    { id: 'manuals', label: 'Manuales y Servicios' },
    { id: 'certifications', label: 'Certificados & Estámpar' },
    { id: 'guides', label: 'Guías de Ingeniería' }
  ];

  return (
    <div id="downloads-portal" className="flex flex-col gap-8 text-left animate-fadeIn">
      {/* Visual Header introduction */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant/30 pb-6">
        <div>
          <h1 className="font-sans font-extrabold text-3xl text-primary tracking-tight">Centro de Descargas Técnicas</h1>
          <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            Ponemos a disposición de ingenieros, jefes de mantenimiento y talleres las fichas técnicas, certificados ASME oficiales y guías operativas de TB Neumática. Descarga de forma directa e inmediata.
          </p>
        </div>
        
        {/* Statistics pill */}
        <div className="flex gap-4 self-start md:self-center bg-surface-container/60 border border-outline-variant/30 rounded-xl p-3 font-mono text-xs">
          <div className="flex flex-col pr-4 border-r border-outline-variant/35">
            <span className="text-on-surface-variant leading-none uppercase text-[10px] font-bold">Documentos</span>
            <span className="text-secondary font-bold text-lg leading-none mt-1">{DOWNLOAD_DATABASE.length}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-on-surface-variant leading-none uppercase text-[10px] font-bold">Estado Servidor</span>
            <span className="text-tertiary font-bold text-sm leading-none mt-1.5 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-tertiary animate-pulse inline-block" /> ONLINE
            </span>
          </div>
        </div>
      </div>

      {/* Control Bar: Search & Category filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        {/* Search Input block */}
        <div className="relative flex-grow max-w-xl">
          <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant pointer-events-none">
            <Search size={18} />
          </span>
          <input
            id="download-search-field"
            type="text"
            placeholder="Buscar por marca, modelo o palabra técnica clave (ej. ASME, Hertz, Fugas...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface-container rounded-xl border border-outline-variant/40 hover:border-outline-variant/80 focus:border-primary focus:outline-none transition-all font-sans text-sm text-on-surface"
          />
        </div>

        {/* Categories slider */}
        <div className="flex flex-wrap gap-2 items-center overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          <span className="font-sans text-xs text-on-surface-variant flex items-center gap-1.5 mr-1 font-semibold">
            <Filter size={14} /> Filtrar por:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`py-1.5 px-3 rounded-lg font-sans text-xs font-semibold cursor-pointer transition-all border whitespace-nowrap
                ${selectedCategory === cat.id 
                  ? 'bg-secondary-container text-on-secondary border-secondary shadow-[0_0_8px_rgba(0,219,231,0.25)]' 
                  : 'bg-surface-container/40 text-on-surface-variant border-outline-variant/20 hover:border-outline-variant hover:bg-surface-container'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Downloadable Cards */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isHovered = hoveredId === item.id;
            const isSuccess = downloadSuccessId === item.id;

            return (
              <div
                key={item.id}
                id={`download-card-${item.id}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`bg-surface-container rounded-xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative group
                  ${isSuccess 
                    ? 'border-tertiary/60 shadow-[0_0_15px_rgba(42,229,0,0.12)] bg-surface-container-high' 
                    : 'border-outline-variant/30 hover:border-outline-variant hover:shadow-[0_4px_20px_rgba(0,219,231,0.04)]'
                  }`}
              >
                {/* Visual Category Label bar */}
                <div className="p-5 flex flex-col gap-3 text-left">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-mono font-bold border tracking-wider
                      ${item.category === 'catalogs' ? 'bg-primary-container/20 text-secondary border-secondary/30' : ''}
                      ${item.category === 'manuals' ? 'bg-tertiary-container/25 text-tertiary border-tertiary/30' : ''}
                      ${item.category === 'certifications' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' : ''}
                      ${item.category === 'guides' ? 'bg-violet-500/10 text-violet-400 border-violet-500/30' : ''}
                    `}>
                      {item.category === 'catalogs' && 'Ficha de Catálogo'}
                      {item.category === 'manuals' && 'Manual de Operación'}
                      {item.category === 'certifications' && 'Certificado Oficial'}
                      {item.category === 'guides' && 'Guía Técnica de Ingeniería'}
                    </span>

                    {/* Meta indicator brand */}
                    {item.brand && (
                      <span className="font-mono text-[9px] font-extrabold text-on-surface-variant/70 uppercase">
                        MARCA: <strong className="text-on-surface">{item.brand}</strong>
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col gap-1.5 min-h-[140px]">
                    <h3 className="font-sans font-extrabold text-base text-on-surface tracking-tight group-hover:text-primary transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed line-clamp-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Document specifications parameters */}
                  <div className="grid grid-cols-2 gap-2 mt-2 bg-surface-container-low/60 rounded-lg p-2.5 border border-outline-variant/15 font-mono text-[10px] text-on-surface-variant">
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase font-bold text-on-surface-variant/60 leading-tight">Tamaño Archivo</span>
                      <span className="font-bold text-on-surface mt-0.5">{item.fileSize}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase font-bold text-on-surface-variant/60 leading-tight">Formato Nominal</span>
                      <span className="font-bold text-secondary mt-0.5">{item.format} • CERTIFICADO</span>
                    </div>
                    <div className="flex flex-col mt-1">
                      <span className="text-[8px] uppercase font-bold text-on-surface-variant/60 leading-tight">Revisión de Datos</span>
                      <span className="font-bold text-on-surface mt-0.5">{item.version}</span>
                    </div>
                    <div className="flex flex-col mt-1">
                      <span className="text-[8px] uppercase font-bold text-on-surface-variant/60 leading-tight">Total Descargas</span>
                      <span className="font-bold text-tertiary mt-0.5">{item.downloadsCount + (isSuccess ? 1 : 0)} descargas</span>
                    </div>
                  </div>
                </div>

                {/* Footer Download Link Button action area */}
                <div className="px-5 py-4 border-t border-outline-variant/20 flex items-center justify-between bg-surface-container-high/40 mt-auto">
                  <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-sans font-medium">
                    <Clock size={12} />
                    <span>Actualizado 2026</span>
                  </div>

                  <button
                    onClick={() => handleDownload(item)}
                    id={`btn-download-${item.id}`}
                    className={`py-2 px-3.5 rounded font-sans text-xs font-bold transition-all flex items-center gap-1.5 select-none uppercase tracking-wider cursor-pointer
                      ${isSuccess 
                        ? 'bg-tertiary text-on-tertiary shadow-[0_0_12px_rgba(42,229,0,0.35)] animate-pulse' 
                        : 'bg-primary-container text-on-primary hover:bg-secondary-container hover:text-on-secondary shadow-sm hover:shadow-[0_0_10px_rgba(0,219,231,0.25)]'
                      }`}
                  >
                    {isSuccess ? (
                      <>
                        <CheckCircle size={14} className="animate-bounce" />
                        <span>¡Descargado!</span>
                      </>
                    ) : (
                      <>
                        <Download size={14} className={isHovered ? 'translate-y-0.5 transition-transform' : ''} />
                        <span>Descargar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-surface-container/40 border border-outline-variant/30 rounded-xl p-12 text-center flex flex-col items-center gap-4 max-w-lg mx-auto py-16">
          <FileDown size={48} className="text-on-surface-variant/50 animate-bounce" />
          <div>
            <h4 className="font-sans font-bold text-base text-on-surface">No se encontraron archivos</h4>
            <p className="font-sans text-xs text-on-surface-variant mt-1.5 leading-relaxed">
              No hay documentos técnicos que coincidan con los criterios de búsqueda actuales. Intenta simplificar el término o restablece el filtro de categoría.
            </p>
          </div>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-2 py-2 px-4 bg-primary-container text-on-primary hover:bg-on-primary-container rounded font-sans text-xs font-bold transition-colors uppercase"
          >
            Limpiar filtros y búsqueda
          </button>
        </div>
      )}

      {/* Useful tips footer & Direct Request banner */}
      <div className="bg-surface-container-low/40 border border-outline-variant/25 rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        <div>
          <h4 className="font-sans font-bold text-sm text-primary flex items-center gap-2 mb-2">
            <Cpu size={16} /> Fichas Técnicas Oficiales
          </h4>
          <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
            Consulte las dimensiones exactas, diámetros de brida neumática nominales y voltajes requeridos antes de la obra civil o preparación eléctrica.
          </p>
        </div>
        
        <div>
          <h4 className="font-sans font-bold text-sm text-primary flex items-center gap-2 mb-2">
            <ShieldCheck size={16} /> Respaldo de Seguro STPS
          </h4>
          <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
            Nuestros recipientes de aire incluyen certificados de dictamen avalados e inspección hidrostática para cumplir directamente con la norma NOM-020.
          </p>
        </div>

        <div>
          <h4 className="font-sans font-bold text-sm text-primary flex items-center gap-2 mb-2">
            <Award size={16} /> Ingeniería Hecha a la Medida
          </h4>
          <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
            Si requiere planos CAD (.dwg) específicos de secadores o diagramas de aire o tubería específicos, nuestro equipo de ingenieros los dibuja para usted.
          </p>
        </div>
      </div>

      {/* Corporate download direct call trigger */}
      <section className="p-6 rounded-xl border border-dashed border-outline-variant/60 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-surface-container-lowest/80 text-left">
        <div>
          <h4 className="font-sans font-extrabold text-sm text-on-surface">¿Necesitas un proyecto o catálogo corporativo adicional impreso?</h4>
          <p className="font-sans text-xs text-on-surface-variant mt-1">
            Si su corporativo requiere cotizaciones selladas, acreditaciones de distribuidor certificado o cartas de garantía física, lo proporcionamos al instante.
          </p>
        </div>
        
        <a
          href="https://wa.me/524771361031?text=Hola%20TB%20Neum%C3%A1tica.%20Requiero%20fichas%20originales%20con%20membrete%20y%20precios%20de%20escala%20para%20proyecto."
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-4 bg-tertiary text-on-tertiary hover:opacity-90 rounded font-sans text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all text-center self-stretch sm:self-auto justify-center"
        >
          <ExternalLink size={14} /> Solicitar Ficha por WhatsApp
        </a>
      </section>
    </div>
  );
}
