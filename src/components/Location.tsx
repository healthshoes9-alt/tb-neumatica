import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, CalendarDays, ClipboardCheck, ArrowUpRight, Send, Check } from 'lucide-react';

export default function Location() {
  const [userName, setUserName] = useState('');
  const [company, setCompany] = useState('');
  const [serviceType, setServiceType] = useState('correctivo');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName || !company) return;

    // Build the WhatsApp message template based on booking details
    const serviceLabel = {
      'puestas-marcha': 'Arranque oficial de Compresor / Puesta en marcha',
      'preventivo': 'Plan de Mantenimiento Preventivo Bimestral',
      'correctivo': 'Reparación Técnica Urgente - Diagnóstico',
      'auditoria': 'Auditoría de Fuga de Aire e Instalación de tuberías Blue'
    }[serviceType] || serviceType;

    const formattedText = `Hola TB Neumática. Solicito agendar una visita técnica para mi planta:\n\n` +
      `👤 *Cliente:* ${userName}\n` +
      `🏢 *Empresa / Planta:* ${company}\n` +
      `🛠️ *Servicio Requerido:* ${serviceLabel}\n` +
      `📅 *Fecha Tentativa:* ${date}\n` +
      `📝 *Notas / Detalles del equipo:* ${description || 'N/A'}\n\n` +
      `Quedo en espera de confirmar hora exacta disponible. ¡Gracias!`;

    const encodedText = encodeURIComponent(formattedText);
    const waUrl = `https://wa.me/524771361031?text=${encodedText}`;
    
    // Open in a new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 4000);
  };

  return (
    <div className="flex flex-col gap-8 w-full text-left">
      <div>
        <h2 className="font-sans font-extrabold text-2xl text-primary mb-1">Centro de Distribución y Matriz León</h2>
        <p className="font-sans text-sm text-on-surface-variant">
          Punto central de soporte, venta de refacciones originales y diagnóstico industrial para toda la región del Bajío.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Card: Map and Coordinates */}
        <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/30 flex flex-col justify-between">
          <div className="relative h-60 bg-surface-container-lowest overflow-hidden">
            <img
              alt="Isometric location map in Leon Gto"
              className="w-full h-full object-cover opacity-60 mix-blend-screen"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEEVfbZUSKCH6fCVuaOGwnGgiC-C4f1J0zrhy_-heiP8Nbd9w4KXtJ7DHKo-ejgY9aqmKqhIz6JxNvFMvaske8qYNE002psHZdpLyGlnV3Rs2_hUJPpHFOpbsZrsBJCXODbX7AjXSkQlCAI3LaPgVuNSpHTVo-3o2Wx6xROIjXyVphI0v0hYq84fSSLVKL_4Y762_zKDPHbmWv4lwOXGEM-yrLqV_LSZD6kYMlcT1PLu5xvXiZHQuTh6_uGk-bO-GdT6CoOAF3FAB4"
            />
            {/* Pulsing indicator overlay on Map location Pin */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="relative flex h-8 w-8">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
                <span className="relative inline-flex rounded-full h-8 w-8 bg-secondary-container items-center justify-center text-on-secondary shadow-lg">
                  <MapPin size={16} />
                </span>
              </span>
            </div>

            {/* Float badge link to external map */}
            <a
              href="https://maps.google.com/?q=Blvd.+Juan+José+Torres+Landa+4230,+Azteca+1a+Secc,+Leon,+Gto"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 right-3 bg-surface border border-outline-variant/60 hover:border-secondary px-3 py-1.5 rounded text-[10px] font-mono font-bold text-outline hover:text-secondary uppercase flex items-center gap-1 transition-all"
            >
              Google Maps <ArrowUpRight size={10} />
            </a>
          </div>

          {/* Location physical credentials stats */}
          <div className="p-6 md:p-8 flex flex-col justify-between flex-grow gap-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-secondary-container shrink-0 mt-0.5" size={18} />
                <div className="text-left font-sans">
                  <span className="text-sm font-bold text-on-surface block">Dirección Matriz:</span>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Blvd. Juan José Torres Landa No. 4230-32,<br />Col. Azteca 1ª Sección, León, Gto. CP 37520
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-outline-variant/20" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 text-xs leading-5">
                  <Clock className="text-secondary-container shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="font-bold text-on-surface block">Horario de Oficina:</span>
                    <p className="text-outline text-2xs md:text-xs">
                      Lunes a Viernes: 8:30 AM – 6:30 PM<br />
                      Sábados: 9:00 AM – 2:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs leading-5">
                  <Phone className="text-secondary-container shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="font-bold text-on-surface block">Atención Directa:</span>
                    <a href="tel:+524771361031" className="text-outline hover:text-secondary underline font-mono block">
                      +52 (477) 136 1031
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-surface-container-low border border-outline-variant/30 rounded-lg text-xs text-on-surface-variant flex gap-2.5 leading-relaxed">
              <span>⚠️</span>
              <div>
                <strong className="text-on-surface font-semibold">Soporte Técnico de Emergencia 24H:</strong> Contamos con equipo de ingenieros motorizados de guardia para plantas en paro forzado de producción en zona Bajío. Marcar directo para respuesta crítica.
              </div>
            </div>
          </div>
        </div>

        {/* Right Card: Book Technical Service Visit Form */}
        <div className="bg-surface-container rounded-xl p-5 md:p-6 border border-outline-variant/30 flex flex-col justify-between">
          <div className="text-left">
            <div className="flex items-center gap-2">
              <CalendarDays className="text-secondary-container" size={18} />
              <h3 className="font-sans font-extrabold text-base text-on-surface">Agendar Asistencia / Visita de Diagnóstico</h3>
            </div>
            <p className="text-xs text-on-surface-variant mt-1 mb-4 leading-relaxed">
              Completa este formulario rápido para precargar los requerimientos de tu planta y coordinar una auditoría de fugas de aire, instalación de redes o póliza de mantenimiento correctivo.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 text-xs text-left">
              <div>
                <label className="text-[10px] font-mono text-outline block mb-1 uppercase">Nombre del Responsable:</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Ing. Carlos Lozano"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded p-2.5 focus:border-secondary focus:ring-1 focus:ring-secondary/20 outline-none text-on-surface transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-outline block mb-1 uppercase">Empresa / Razón Social:</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Plasticos Bajio S.A. de C.V."
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded p-2.5 focus:border-secondary focus:ring-1 focus:ring-secondary/20 outline-none text-on-surface transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[10px] font-mono text-outline block mb-1 uppercase">Tipo de Servicio:</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded p-2.5 focus:border-secondary focus:ring-1 focus:ring-secondary/20 outline-none text-on-surface font-sans transition-colors cursor-pointer"
                  >
                    <option value="puestas-marcha">Arranque de Equipo Nuevo</option>
                    <option value="preventivo">Mantenimiento Preventivo</option>
                    <option value="correctivo">Falla / Mantenimiento Correctivo</option>
                    <option value="auditoria">Auditoría / Diseño de Red de Aire</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-mono text-outline block mb-1 uppercase">Fecha sugerida:</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded p-2.5 focus:border-secondary focus:ring-1 focus:ring-secondary/20 outline-none text-on-surface font-mono transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-outline block mb-1 uppercase">Especificaciones del Compresor o Problema (Opcional):</label>
                <textarea
                  rows={2}
                  value={description}
                  placeholder="Ej. Compresor Hertz de 50 HP emite alarma de sobretemperatura o solicitamos cotizar tendido de aluminio de 1 pulgada..."
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded p-2.5 focus:border-secondary focus:ring-1 focus:ring-secondary/20 outline-none text-on-surface transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded bg-tertiary-container hover:bg-tertiary hover:text-on-tertiary text-tertiary transition-all font-bold uppercase tracking-wider text-[11px] font-mono flex items-center justify-center gap-1.5 cursor-pointer shadow-lg hover:shadow-[0_0_15px_rgba(42,229,0,0.4)] mt-1"
              >
                {isBooked ? (
                  <>
                    <Check size={14} /> Solicitud Procesada!
                  </>
                ) : (
                  <>
                    <Send size={12} /> Agendar y Coordinar por WhatsApp
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
