import { Product, Brand } from './types';

export const BRANDS: Brand[] = [
  {
    id: 'hertz',
    name: 'Hertz Kompressoren',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1DMtlw1MtxI7a3a17WH8j2wVdtr76py-geqxsTWvmiAcpDJ5AjzkwuhLjsScisnhexsNERLu6qQCzAKa71D-eJIGSi11s5AXSpl0UXrahpV-F5L41WuPKHGsaAkalwo-2smlI8mRZuRms3qJC1jurgFRNlrGZ1pJjufqTqkgPOYgqSVZ52a0VZBDEtnoR49bS8ctl5X_D-Ohxu_Zk30AhbK6H_g1Z2WYWex8bCFznoafoNpXF2may4HfScxp1z0y3Ys74WEnWX7W9',
    description: 'Ingeniería alemana de clase mundial. Líder global en compresores de tornillo rotativo de alta eficiencia, sistemas de recuperación de calor y libre de aceite.',
    origin: 'Alemania',
    specialty: 'Compresores de Tornillo y Libres de Aceite de Gran Escala'
  },
  {
    id: 'silverline',
    name: 'Silverline',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDbNSlu15F1hbUp2I0UnB9ruBjChiDSO6at8s-9InBB3GajsjpolLT9fPitQjxkhU8jNAdTVT_webH-4pQh6Vv1Z2CEmclq7NQPUpFKqda-XTFERBULZzFTV39BCggvrxvRm80bujasBKrKE99SpU9ShAHjkuteaJN1MHMiasIKcyIlo6uCu3BkQfSZkQg1su8_lR7bKy2LYTH-bX-fSVXih65dBUP2tWMT-LBSIJcklmn6Fga53Urjxu3maz9Fd-AQ2rUQU668f3f',
    description: 'Equipos robustos ideales para talleres mecánicos, herrerías y manufactura mediana. Máxima confiabilidad mecánica con mínimo costo operativo.',
    origin: 'América Latina / Global',
    specialty: 'Compresores de Pistón de Alta Presión y Lubricados'
  },
  {
    id: 'carroll',
    name: 'Carroll Power On Air',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-3s7GNe5Fsln1DIUcyNe0obDr-oivHLM8QbQNBiyJ5VCWQBg2OlR27ZzPTgXDBIBFx3Y_0KSLFRwxScb360ZWDdrneyQWfQKSlwFyU0RNz5ehLiDyWfkhH6bzQPo8ACgvALrWjRWDK6PwTddq7_b8LiO1xygC-wIWoAt7B5tII1rDHLg-X-Qr0VBtJ25LmIjoobgqwY7ejVpVo0J60Wjt4IFj0K3diyI7e0XHHq8KMxet0Vk7ETNcCjClerQymo057iwwbc0obvRF',
    description: 'Tratamiento de aire comprimido premium. Secadores refrigerativos, filtros coalescentes e instrumentos de purga para aire 100% seco y limpio.',
    origin: 'EE. UU.',
    specialty: 'Secadores de Aire y Sistemas de Filtración Coalescente'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'hertz-impetus',
    name: 'Hertz Impetus VSD',
    type: 'rotativo',
    categoryLabel: 'Tornillo Rotativo',
    description: 'Tecnología alemana de velocidad variable (VSD). Máximo ahorro energético de hasta 35% adaptando el flujo a la demanda real.',
    longDescription: 'El Hertz Impetus es el estándar de oro en sistemas de aire comprimido industrial pesado. Equipado con un controlador digital de última generación, monitoreo en tiempo real, gabinete acústico de bajo ruido e inversor de frecuencia inteligente. Ideal para plantas de manufactura continua de alta demanda.',
    brand: 'Hertz',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh4zgP1LAUZ531GYLKxvwTfqbHVAREK063FL6AN-tO8T5IwVzpwdE40ln2w1eeLcv2kDw76N-JqiY2Q2MxIa7fwGNvDIM5KUMTIzi6mh0HbkEhQcGCyK-JSWi4zzKy0bNr_olCzmae79x8M7Tq7maxqwzAmFyoR8ItzOSV8wabSP6z5GhXlWTUN6HwSUYvRFkoT8W1vuyKR5U2iWjKenamPchisyrDRKy5FMcA1yS3FMftP5eT8b0cwRuDIDgH0p6AWOVzt9t057Eh',
    specs: {
      hp: '50 - 150 HP',
      flowRate: '180 - 680 CFM',
      pressure: '115 - 145 PSI',
      cooling: 'Agua / Aire con Recuperación de Calor',
      voltage: '440V / 3 Fases / 60Hz',
      dimensions: '1850 x 1200 x 1650 mm'
    },
    features: [
      'Inversor de velocidad variable (VSD) integrado',
      'Sistema de recuperación de calor para agua caliente de procesos',
      'Transmisión directa sin pérdidas de energía',
      'Nivel de ruido ultra-bajo de hasta 68 dB(A)',
      'Filtro de aire de alta eficiencia de dos etapas'
    ],
    highEfficiency: true,
    recommendedFor: 'Industria Automotriz, Cementeras, Plásticos y Manufactura de Alta Escala.'
  },
  {
    id: 'silverline-piston-pro',
    name: 'Silverline Heavy Duty Pro',
    type: 'piston',
    categoryLabel: 'Pistón Lubricado',
    description: 'Compresor de pistón de dos etapas de hierro fundido. Fuerza indestructible y mantenimiento extremadamente económico.',
    longDescription: 'Diseñado para soportar jornadas rigurosas en talleres mecánicos e industrias medianas. El cabezal de hierro fundido de baja velocidad garantiza temperaturas operativas frías y máxima longevidad industrial.',
    brand: 'Silverline',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHYyerMcHc3Y1q06aU0MLzlZx0doqu6Yji_8cAFnSmOawEx4W4IZ1rmUr7Bv9KrTVwpUUb5QSs68TZI6T37lZKrYo1u2FVifbap2ljJp5RkpV_mCwpAZ5Psb35yBHVXi0koZPwOpH8YR1NIzwWCoOHiV6S6eNIDYCQ1h5cGk7uW0-ovDFKPFpfRpi0VTRRrp2RsiYQqanG5wug5bK_O790FaHqxkLSMI-Z8GqVYGX_lQ7EZA1BXM2VQuN6bOwwYYTqfg7r8cPHQFVK',
    specs: {
      hp: '10 - 20 HP',
      flowRate: '35 - 75 CFM',
      pressure: '175 PSI',
      cooling: 'Aire Forzado por Volante Colector',
      voltage: '220V - 440V / Trifásico',
      tankVolume: '500 Litros (Horizontal)',
      dimensions: '1900 x 750 x 1350 mm'
    },
    features: [
      'Cilindros de hierro fundido rectificados de alta precisión',
      'Tanque fabricado bajo normas ASME con certificado oficial',
      'Presostato Heavy Duty con válvula de alivio integrada',
      'Transmisión por polea y banda con rejilla protectora metálica',
      'Arrancador magnético integrado en gabinete contra polvo'
    ],
    highEfficiency: false,
    recommendedFor: 'Talleres Automotrices, Herrería de Estructuras Pesadas, Sandblast y Llenado de Alta Presión.'
  },
  {
    id: 'hertz-cleanair-oilfree',
    name: 'Hertz Scroll CleanAir',
    type: 'libre-aceite',
    categoryLabel: 'Libre de Aceite',
    description: 'Aire comprimido 100% puro certificado Clase 0. Ideal para procesos donde la más mínima gota de aceite arruinaría la producción.',
    longDescription: 'La tecnología Scroll orbital libre de aceite de Hertz ofrece una pureza excepcional. Sin riesgo de contaminación de lubricación, ideal para el sector médico, laboratorios, embotelladoras e industria alimenticia que exigen cumplimiento estricto de BPM e ISO 8573-1.',
    brand: 'Hertz',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8UbGZWGBtHxnbCcDOa7_U9CQMEx6JI8Gcfe7l0bEqkX5w4vYHV-wM5DBp0LGUwebBop4FVS_bk-nJK3jpSM3ZLv-mFqgu3X5yLrhDhIU0spSJXZvpC9v6UjoM9_xlE4142Ep08HE_HHA4EyFuGenn-YfC5alqQGVz-r_T_CgTcmnxa7croIhMTCGfWGSf_oguo5WhglbkOtOJJjW1LOmZSOnVA9O05ijgKcSzG6SdcVxDi2vUs9VZOOrfQJBaR1R0bTxUWlZYrvW1',
    specs: {
      hp: '5 - 30 HP',
      flowRate: '15 - 96 CFM',
      pressure: '115 - 145 PSI',
      cooling: 'Aire con serpentín de cobre de alta disipación',
      voltage: '220V / 3 Fases / 60Hz',
      tankVolume: '250 - 500 Litros (Seco)',
      dimensions: '1400 x 900 x 1200 mm'
    },
    features: [
      'Compresión orbital (Scroll) de fricción ultra baja',
      'Aire certificado ISO Clase 0 libre de aceite',
      'Funcionamiento silencioso menor a 59 dB(A)',
      'Perfecto para sistemas de control automatizado sensible',
      'Secador y filtros coalescentes integrados (Opcional)'
    ],
    highEfficiency: true,
    recommendedFor: 'Hospitales, Farmacéuticas, Alimentos y Bebidas, Electrónica de Precisión.'
  },
  {
    id: 'carroll-dry-plus',
    name: 'Secador Carroll DryPlus 120',
    type: 'secador',
    categoryLabel: 'Secador Refrigerativo',
    description: 'Elimina el 99.9% de la humedad condensada en la línea de aire comprimido para prevenir óxido en tuberías y fallas en herramientas.',
    longDescription: 'El secador Carroll DryPlus proporciona un punto de rocío a presión constante (PDP). Previene la corrosión en pistones neumáticos, válvulas solenoides y herramientas de impacto. Aumenta la vida útil de su maquinaria neumática de forma exponencial.',
    brand: 'Carroll',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh4zgP1LAUZ531GYLKxvwTfqbHVAREK063FL6AN-tO8T5IwVzpwdE40ln2w1eeLcv2kDw76N-JqiY2Q2MxIa7fwGNvDIM5KUMTIzi6mh0HbkEhQcGCyK-JSWi4zzKy0bNr_olCzmae79x8M7Tq7maxqwzAmFyoR8ItzOSV8wabSP6z5GhXlWTUN6HwSUYvRFkoT8W1vuyKR5U2iWjKenamPchisyrDRKy5FMcA1yS3FMftP5eT8b0cwRuDIDgH0p6AWOVzt9t057Eh', // High quality illustration representing dryers
    specs: {
      hp: 'N/A (Eléctrico: 1.2 kW)',
      flowRate: 'Hasta 120 CFM Soportados',
      pressure: 'Máx 230 PSI de Entrada',
      cooling: 'Refrigerante Ecológico R134a',
      voltage: '110V - 120V / Monofásico',
      dimensions: '600 x 480 x 720 mm'
    },
    features: [
      'Intercambiador de calor de placas de acero inoxidable compacto',
      'Control electrónico digital de punto de rocío inteligente',
      'Drenaje de condensado temporizado programable integrado',
      'Pérdida de presión extremadamente baja (menos de 1.5 PSI)',
      'Compresor hermético de alta fiabilidad'
    ],
    highEfficiency: true,
    recommendedFor: 'Plantas con tuberías metálicas susceptibles a óxido, Cabinas de Pintura Automotriz, Empacadoras.'
  }
];

export const GENERAL_SPECS_STEPS = [
  {
    title: 'Giro o Industria',
    subtitle: 'Elige tu tipo de uso principal para determinar el nivel de pureza del aire.',
    options: [
      { id: 'taller', label: 'Taller Mecánico / Pintura General', purity: 'low', type: 'piston' },
      { id: 'manufactura', label: 'Manufactura Mediana / Maquinado CNC', purity: 'medium', type: 'rotativo' },
      { id: 'alimentos', label: 'Alimentos y Bebidas / Empaque', purity: 'high', type: 'libre-aceite' },
      { id: 'medico', label: 'Médico, Laboratorio o Farmacéutica', purity: 'high', type: 'libre-aceite' },
      { id: 'pesado', label: 'Uso Pesado / Sandblast / Construcción', purity: 'low', type: 'rotativo' }
    ]
  },
  {
    title: 'Uso Continuo o Intermitente',
    subtitle: '¿Tu flujo de trabajo opera sin parar o de forma encendida y apagada?',
    options: [
      { id: 'continuous', label: 'Operación Continua (Línea de producción automatizada o constante)', cycle: 'continuous' },
      { id: 'intermittent', label: 'Ciclos Intermitentes (Las herramientas se usan por intervalos cortos)', cycle: 'intermittent' }
    ]
  },
  {
    title: 'Toma de Aire / Caudal Estimado',
    subtitle: 'Si conoces el consumo de tus herramientas, proporciónalo en CFM (Pies Cúbicos por Minuto).',
    isRangeSlider: true,
    minCfm: 10,
    maxCfm: 500,
    defaultCfm: 50
  }
];

export const METRIC_INFOS = [
  {
    title: '¿Qué es el CFM?',
    desc: 'Cubic Feet per Minute (Pies Cúbicos por Minuto). Es la medida de flujo de volumen de aire. Tus herramientas consumen CFM; el compresor debe igualar o superar este consumo.'
  },
  {
    title: '¿Qué es el PSI?',
    desc: 'Pounds per Square Inch (Libras por Pulgada Cuadrada). Es la presión de fuerza del aire. Herramientas industriales suelen requerir entre 90 y 120 PSI, mientras que equipos pesados pueden subir a 175 PSI.'
  },
  {
    title: '¿Por qué Secar el Aire?',
    desc: 'Cuando el aire se comprime, su humedad natural se condensa en agua líquida. Un Secador remueve este líquido protegiendo de oxidación tus tuberías, máquinas y la calidad del producto final.'
  }
];
