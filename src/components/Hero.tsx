import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Code2, Database, Cpu } from 'lucide-react';
import { whatsappUrl } from '../utils/contact';

const typewriterLines = [
  'elimina processos manuais.',
  'escala operações B2B.',
  'transforma dados em decisões.',
  'integra sistemas críticos.',
];

function TypewriterText() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    const current = typewriterLines[lineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => {
          setText(current.slice(0, charIndex + 1));
          setCharIndex(c => c + 1);
        }, 55);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setText(current.slice(0, charIndex - 1));
          setCharIndex(c => c - 1);
        }, 30);
      } else {
        setDeleting(false);
        setLineIndex(l => (l + 1) % typewriterLines.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, lineIndex]);

  return (
    <span style={{ color: '#A855F7' }}>
      {text}
      <span className="animate-blink" style={{ color: '#7C3AED' }}>|</span>
    </span>
  );
}

const floatingBadges = [
  { icon: <Code2 size={14} />, label: 'Python · RPA', delay: '0s', x: '-5%', y: '20%' },
  { icon: <Database size={14} />, label: 'SQL · Power BI', delay: '1.5s', x: '88%', y: '35%' },
  { icon: <Cpu size={14} />, label: 'API · REST', delay: '0.8s', x: '80%', y: '72%' },
];

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollDown = () => {
    const el = document.querySelector('#solucoes');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open(whatsappUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background image overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(37,99,235,0.12) 0%, transparent 70%), linear-gradient(180deg, rgba(8,12,20,0.2) 0%, rgba(8,12,20,0.85) 70%, #080C14 100%)',
        }}
      />

      {/* Floating badges — desktop only */}
      {floatingBadges.map((badge, i) => (
        <div
          key={i}
          className="hidden lg:flex absolute items-center gap-2 glass-card rounded-full px-3 py-2 animate-float"
          style={{
            left: badge.x,
            top: badge.y,
            animationDelay: badge.delay,
            border: '1px solid rgba(124,58,237,0.25)',
            zIndex: 2,
          }}
        >
          <span style={{ color: '#A855F7' }}>{badge.icon}</span>
          <span className="font-mono text-xs" style={{ color: '#94A3B8' }}>{badge.label}</span>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-6">
        {/* Badge */}
        <div
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0.1s' }}
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{
              background: 'rgba(124,58,237,0.12)',
              border: '1px solid rgba(124,58,237,0.3)',
              color: '#A855F7',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: '#A855F7' }} />
            Tecnologia B2B · Automação · Dados
          </span>
        </div>

        {/* Main headline */}
        <div
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.25s' }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
            Tecnologia não é custo.
            <br />
            <span className="gradient-text text-glow">É estratégia.</span>
          </h1>
        </div>

        {/* Typewriter subtitle */}
        <div
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.4s' }}
        >
          <p className="text-lg sm:text-xl md:text-2xl font-light max-w-2xl" style={{ color: '#94A3B8' }}>
            Nossa engenharia{' '}
            <TypewriterText />
          </p>
        </div>

        {/* Description */}
        <div
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.55s' }}
        >
          <p className="text-base max-w-xl leading-relaxed" style={{ color: '#64748B' }}>
            Substituímos planilhas ineficientes e processos manuais morosos por{' '}
            <strong style={{ color: '#94A3B8' }}>fluxos inteligentes e sistemas sob medida</strong>{' '}
            que geram eficiência operacional mensurável.
          </p>
        </div>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center gap-4 mt-2 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.7s' }}
        >
          <button
            onClick={openWhatsApp}
            className="btn-primary flex items-center gap-2.5 text-white font-semibold px-7 py-3.5 rounded-xl text-base cursor-pointer"
            aria-label="Solicitar diagnóstico gratuito via WhatsApp"
          >
            Diagnóstico Gratuito
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <button
            onClick={() => document.querySelector('#solucoes')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline flex items-center gap-2 font-medium px-7 py-3.5 rounded-xl text-sm cursor-pointer"
            style={{ color: '#94A3B8' }}
          >
            Ver Soluções
          </button>
        </div>

        {/* Stats row */}
        <div
          className={`grid grid-cols-3 gap-4 sm:gap-8 mt-10 w-full max-w-lg transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.9s' }}
        >
          {[
            { value: '95%', label: 'Redução de retrabalho' },
            { value: '10×', label: 'Velocidade de entrega' },
            { value: '360°', label: 'Visão de projeto' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black gradient-text">{stat.value}</div>
              <div className="text-xs mt-1 leading-tight" style={{ color: '#7C8BA1' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer animate-float"
        style={{ color: '#7C8BA1' }}
        aria-label="Rolar para baixo"
      >
        <span className="text-xs tracking-widest uppercase font-mono" style={{ fontSize: '10px' }}>scroll</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
}
