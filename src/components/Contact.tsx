import { MessageCircle, Mail, ArrowUpRight, Clock, Shield, Zap } from 'lucide-react';
import { useInView } from '../utils/useInView';
import { whatsappUrl, emailMailto, EMAIL } from '../utils/contact';

const PROCESS_STEPS = [
  {
    step: '01',
    label: 'Análise da Dor',
    desc: 'Em uma conversa objetiva, entendemos seu contexto e identificamos a oportunidade.',
    color: '#A855F7',
  },
  {
    step: '02',
    label: 'Proposta Técnica',
    desc: 'Apresentamos uma solução sob medida com escopo, prazo e estimativa clara.',
    color: '#3B82F6',
  },
  {
    step: '03',
    label: 'Início do Projeto',
    desc: 'Kickoff com milestones definidos e entrega orientada a resultados mensuráveis.',
    color: '#22D3EE',
  },
];

const TRUST_SIGNALS = [
  { icon: <Clock size={14} />, text: 'Resposta em minutos em horário comercial' },
  { icon: <Shield size={14} />, text: 'Sigilo sob NDA quando o projeto exigir' },
  { icon: <Zap size={14} />, text: 'Diagnóstico inicial sem custo nem compromisso' },
];

export default function Contact() {
  const { ref, inView } = useInView(0.05);

  const openWhatsApp = () => {
    window.open(whatsappUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contato"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: 'var(--bg-surface)' }}
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)',
          transform: 'translate(20%, 20%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-0 h-px w-full"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <div
          className="text-center mb-14"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}
        >
          <span
            className="text-xs font-mono tracking-widest uppercase mb-3 block"
            style={{ color: '#7C3AED' }}
          >
            // Contato Direto
          </span>
          <h2
            className="text-3xl sm:text-4xl font-black leading-tight mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Vamos resolver seu{' '}
            <span className="gradient-text">gargalo operacional</span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Sem formulário. Sem esperar 24h. Fale diretamente com nossa equipe técnica e tenha uma
            análise objetiva da sua operação em <strong style={{ color: '#94A3B8' }}>minutos</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: Channels (primary CTA) */}
          <div
            className="flex flex-col gap-5"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-30px)',
              transition: 'all 0.7s ease 0.2s',
            }}
          >
            {/* WhatsApp — primary */}
            <button
              onClick={openWhatsApp}
              className="glass-card rounded-2xl p-6 sm:p-7 text-left cursor-pointer group transition-all"
              style={{
                border: '1px solid rgba(34,197,94,0.3)',
                background:
                  'linear-gradient(135deg, rgba(34,197,94,0.08) 0%, rgba(34,197,94,0.02) 100%)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(34,197,94,0.55)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(34,197,94,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(34,197,94,0.3)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              aria-label="Abrir WhatsApp comercial da FLIMAS"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(34,197,94,0.15)',
                    border: '1px solid rgba(34,197,94,0.3)',
                    color: '#22C55E',
                  }}
                >
                  <MessageCircle size={26} aria-hidden="true" />
                </div>
                <ArrowUpRight
                  size={20}
                  className="opacity-50 group-hover:opacity-100 transition-opacity"
                  style={{ color: '#22C55E' }}
                  aria-hidden="true"
                />
              </div>
              <span
                className="text-xs font-mono tracking-widest uppercase mb-2 block"
                style={{ color: '#22C55E' }}
              >
                Recomendado · Resposta imediata
              </span>
              <h3
                className="text-2xl font-black mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                Falar no WhatsApp
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                Nossa equipe técnica responde em <strong style={{ color: '#94A3B8' }}>minutos</strong>{' '}
                durante o horário comercial. Descreva sua dor e receba uma orientação objetiva — sem
                roteiro de vendas.
              </p>
              <div
                className="inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: '#22C55E' }}
              >
                Iniciar conversa
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </button>

            {/* Email — secondary */}
            <a
              href={emailMailto('Diagnóstico FLIMAS — Contato pelo site', '')}
              className="glass-card rounded-2xl p-6 cursor-pointer group transition-all flex items-center gap-5"
              style={{
                border: '1px solid rgba(59,130,246,0.25)',
                background: 'rgba(59,130,246,0.04)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              aria-label={`Enviar e-mail para ${EMAIL}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(59,130,246,0.12)',
                  border: '1px solid rgba(59,130,246,0.25)',
                  color: '#3B82F6',
                }}
              >
                <Mail size={20} aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className="text-xs font-mono tracking-widest uppercase mb-1 block"
                  style={{ color: '#3B82F6' }}
                >
                  Por e-mail
                </span>
                <p
                  className="text-base font-bold truncate"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {EMAIL}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Retorno em até 24h úteis
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="opacity-50 group-hover:opacity-100 transition-opacity"
                style={{ color: '#3B82F6' }}
                aria-hidden="true"
              />
            </a>

            {/* Trust signals */}
            <ul className="flex flex-col gap-2 mt-1 pl-1">
              {TRUST_SIGNALS.map((t, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span style={{ color: '#7C3AED' }} aria-hidden="true">
                    {t.icon}
                  </span>
                  {t.text}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: process */}
          <div
            className="glass-card rounded-2xl p-6 sm:p-7"
            style={{
              border: '1px solid rgba(30,45,69,0.8)',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(30px)',
              transition: 'all 0.7s ease 0.3s',
            }}
          >
            <span
              className="text-xs font-mono tracking-widest uppercase mb-2 block"
              style={{ color: '#7C3AED' }}
            >
              // O que acontece depois
            </span>
            <h3 className="font-bold text-xl mb-6" style={{ color: 'var(--text-primary)' }}>
              Do primeiro contato à entrega
            </h3>
            <div className="flex flex-col gap-5">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold font-mono"
                    style={{
                      background: `${s.color}15`,
                      color: s.color,
                      border: `1px solid ${s.color}33`,
                    }}
                  >
                    {s.step}
                  </div>
                  <div>
                    <div
                      className="text-base font-semibold mb-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {s.label}
                    </div>
                    <div
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {s.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom signature */}
            <div
              className="mt-7 pt-5 border-t flex items-center gap-3"
              style={{ borderColor: 'rgba(30,45,69,0.6)' }}
            >
              <div
                className="w-2 h-2 rounded-full animate-pulse-glow"
                style={{ background: '#22C55E' }}
                aria-hidden="true"
              />
              <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                Disponível para novos projetos · Seg a Sex · 8h–18h
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
