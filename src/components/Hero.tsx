import { Send, Zap, ShieldAlert, Award } from 'lucide-react';

interface HeroProps {
  onStartAdvisor: () => void;
  onBrowseCatalog: () => void;
}

export default function Hero({ onStartAdvisor, onBrowseCatalog }: HeroProps) {
  return (
    <section className="relative w-full rounded-2xl overflow-hidden min-h-[520px] sm:min-h-[580px] md:min-h-[640px] flex flex-col justify-end p-6 md:p-10 glass-panel mt-6 hud-border">
      {/* Background Image Layer with Cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Technical industrial compressor background"
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEqN4BjuxWRGpkQhPf3Wk03G67b6RK8jfg3ST0eiMZJpogtpjiGYZzlrE8-sGdI7z2Az7ALrLnPfE1bFBngaBm-ZQUjZYZq1cqzJU4I2opCnPiGI1zoVsElXYjS7Uwv3R6Umv8XJkKrJE40bM3qbDE7DPx_XbR0eM-c9_R3uf2sPRj0l8XXhRpoGixJD9Z39D95oAAQ2wx65docnduhNUi-Yk2ydmQk8hvYryZ6VRlJLlHwSOygZT1ucuXqqE7Eqx114Lg-yC56JQX"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/65 to-transparent"></div>
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-surface/40 to-transparent"></div>
      </div>

      {/* Hero Badge Overlay (Floating stats) */}
      <div className="absolute top-6 right-6 hidden lg:flex flex-col gap-3 z-10">
        <div className="flex items-center gap-3 bg-surface-container-highest/80 backdrop-blur-md px-4 py-2.5 rounded-lg border border-outline-variant/50">
          <Award className="text-secondary-container h-5 w-5" />
          <div className="text-left">
            <div className="text-[10px] font-mono uppercase tracking-wider text-outline">Garantía Certificada</div>
            <div className="text-xs font-bold font-sans text-on-surface">Soporte Técnico 24/7</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-surface-container-highest/80 backdrop-blur-md px-4 py-2.5 rounded-lg border border-outline-variant/50">
          <Zap className="text-tertiary h-5 w-5 animate-pulse" />
          <div className="text-left">
            <div className="text-[10px] font-mono uppercase tracking-wider text-outline">Ahorro de Energía</div>
            <div className="text-xs font-bold font-sans text-on-surface">Inversores Hertz Gen II</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-4 max-w-2xl text-left">
        {/* Sub-label */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-secondary-container/10 border border-secondary-container/30 w-fit">
          <span className="h-2 w-2 rounded-full bg-secondary-container animate-ping" />
          <span className="font-mono text-xs uppercase text-secondary-container font-semibold tracking-wider">
            Líderes Bajío / Cobertura Nacional
          </span>
        </div>

        <h1 className="font-sans font-extrabold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-5xl text-on-surface leading-[1.1]">
          Especialistas en<br />
          <span className="bg-gradient-to-r from-secondary-container to-primary bg-clip-text text-transparent">
            Soluciones Neumáticas
          </span>
        </h1>

        <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-[90%]">
          Más de 40 años de experiencia entregando ingeniería confiable, equipos redundantes y servicio de mantenimiento premium para el sector industrial. Es hora de llevar tu planta al siguiente nivel de eficiencia energética.
        </p>

        {/* CTAs Row */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <a
            href="https://wa.me/524771361031?text=Hola%20TB%20Neum%C3%A1tica,%20solicito%20asesor%C3%ADa%20para%20un%20compresor%20industrial."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 py-3 px-6 h-12 rounded-lg font-mono text-xs uppercase font-extrabold text-on-primary bg-gradient-to-r from-primary-container to-inverse-primary hover:scale-[1.02] shadow-[0_0_20px_rgba(0,46,176,0.3)] hover:shadow-[0_0_25px_rgba(0,219,231,0.5)] transition-all cursor-pointer tracking-wider"
          >
            <Send size={14} />
            Cotizar por WhatsApp
          </a>

          <button
            onClick={onStartAdvisor}
            className="inline-flex items-center justify-center gap-2 py-3 px-6 h-12 rounded-lg border-2 border-outline-variant hover:border-secondary-container text-on-surface hover:text-secondary-container font-sans text-xs font-bold transition-all hover:scale-[1.02] bg-surface-container-low/40 hover:bg-surface-container"
          >
            <Zap size={14} className="text-secondary-container" />
            Asesoría Inteligente (Recomendador)
          </button>

          <button
            onClick={onBrowseCatalog}
            className="inline-flex items-center justify-center gap-2 py-3 px-6 h-12 rounded-lg border border-outline-variant/30 text-on-surface-variant hover:text-on-surface font-sans text-xs font-bold transition-all hover:scale-[1.02] hover:bg-surface-container-highest/40"
          >
            Ver Equipos
          </button>
        </div>
      </div>
    </section>
  );
}
