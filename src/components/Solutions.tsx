import { useState } from 'react';
import { Bot, Globe, GitMerge, CheckCircle2, ChevronRight, ArrowRight } from 'lucide-react';
import { useInView } from '../utils/useInView';
import { whatsappUrl } from '../utils/contact';

const services = [
  {
    icon: <Bot size={28} />,
    color: '#A855F7',
    colorBg: 'rgba(168,85,247,0.1)',
    colorBorder: 'rgba(168,85,247,0.2)',
    tag: 'RPA · Automação',
    title: 'Automação de Processos',
    headline: 'Elimine o trabalho manual. Reduza erros. Multiplique a capacidade.',
    description:
      'Desenvolvemos scripts e robôs de software que assumem tarefas repetitivas com precisão absoluta — 24/7, sem falha humana, sem retrabalho.',
    deliverables: [
      'Scripts Python e VBA para automação end-to-end',
      'SAP Scripting e automação ERP corporativo',
      'Bots de coleta, tratamento e carga de dados',
      'Relatórios e alertas automáticos por gatilho',
    ],
    stack: ['Python', 'VBA', 'VBS', 'Java', 'SAP Script'],
    impact: '95% de redução em tarefas manuais',
  },
  {
    icon: <Globe size={28} />,
    color: '#3B82F6',
    colorBg: 'rgba(59,130,246,0.1)',
    colorBorder: 'rgba(59,130,246,0.2)',
    tag: 'Dev · Full Stack',
    title: 'Desenvolvimento de Software',
    headline: 'Sistemas sob medida para o seu modelo de negócio.',
    description:
      'Criamos plataformas web, sistemas de gestão e aplicativos que se encaixam exatamente na sua operação — escaláveis, seguros e com UX orientada a produtividade.',
    deliverables: [
      'Sistemas de gestão e backoffice web',
      'Aplicativos e painéis administrativos',
      'Portais B2B e plataformas SaaS',
      'Arquitetura de software e infraestrutura',
    ],
    stack: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker'],
    impact: 'Entrega ágil com visão 360° do projeto',
  },
  {
    icon: <GitMerge size={28} />,
    color: '#22D3EE',
    colorBg: 'rgba(34,211,238,0.08)',
    colorBorder: 'rgba(34,211,238,0.2)',
    tag: 'APIs · BI · SQL',
    title: 'Integração e Inteligência de Dados',
    headline: 'Conecte sistemas. Unifique dados. Decida com precisão.',
    description:
      'Integramos plataformas díspares, construímos pipelines de dados e entregamos dashboards gerenciais que transformam informação bruta em vantagem competitiva.',
    deliverables: [
      'Consumo e publicação de APIs REST/JSON',
      'Modelagem e arquitetura de bancos SQL',
      'Dashboards executivos em Power BI e Metabase',
      'ETL e pipelines de dados automatizados',
    ],
    stack: ['REST/JSON', 'SQL', 'Power BI', 'Metabase', 'Postman'],
    impact: 'Visibilidade total da operação em tempo real',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, inView } = useInView(0.1);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      ref={ref}
      className="service-card glass-card rounded-2xl p-6 flex flex-col gap-5 cursor-default"
      style={{
        border: `1px solid ${service.colorBorder}`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`,
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: service.colorBg, color: service.color, border: `1px solid ${service.colorBorder}` }}
        >
          {service.icon}
        </div>
        <span className="tech-tag mt-1">{service.tag}</span>
      </div>

      {/* Content */}
      <div>
        <h3 className="text-xl font-bold mb-1" style={{ color: '#F0F4FF' }}>{service.title}</h3>
        <p className="text-sm font-medium mb-3" style={{ color: service.color }}>{service.headline}</p>
        <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{service.description}</p>
      </div>

      {/* Deliverables */}
      <div
        className="overflow-hidden transition-all duration-500"
        style={{ maxHeight: expanded ? '300px' : '0px', opacity: expanded ? 1 : 0 }}
      >
        <ul className="flex flex-col gap-2 pt-1">
          {service.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2 text-sm" style={{ color: '#94A3B8' }}>
              <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: service.color }} />
              {d}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-4 border-t flex flex-col gap-3" style={{ borderColor: 'rgba(30,45,69,0.6)' }}>
        {/* Stack tags */}
        <div className="flex flex-wrap gap-1.5">
          {service.stack.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>

        {/* Impact + expand */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium" style={{ color: service.color }}>
            ↗ {service.impact}
          </span>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs font-medium cursor-pointer transition-colors"
            style={{ color: '#7C8BA1' }}
            onMouseEnter={e => (e.currentTarget.style.color = service.color)}
            onMouseLeave={e => (e.currentTarget.style.color = '#475569')}
          >
            {expanded ? 'Menos detalhes' : 'Ver entregas'}
            <ChevronRight
              size={14}
              style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Solutions() {
  const { ref, inView } = useInView();

  return (
    <section id="solucoes" className="py-24 px-6 relative" style={{ background: 'var(--bg-primary)' }}>
      {/* Subtle divider glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(124,58,237,0.4), transparent)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div
          ref={ref}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <div>
            <span className="text-xs font-mono tracking-widest uppercase mb-3 block" style={{ color: '#7C3AED' }}>
              // Nossas Soluções
            </span>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight section-underline" style={{ color: '#F0F4FF' }}>
              Entregamos resultado.
              <br />
              <span className="gradient-text">Não apenas código.</span>
            </h2>
          </div>
          <p className="text-base max-w-xs leading-relaxed" style={{ color: '#64748B' }}>
            Cada solução é dimensionada para o seu contexto operacional e com foco em ROI mensurável.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div
          className="mt-14 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(37,99,235,0.08) 100%)',
            border: '1px solid rgba(124,58,237,0.2)',
          }}
        >
          <div>
            <p className="text-lg font-bold" style={{ color: '#F0F4FF' }}>
              Não sabe por onde começar?
            </p>
            <p className="text-sm mt-1" style={{ color: '#64748B' }}>
              Faça um diagnóstico gratuito da sua operação e identifique os maiores gargalos.
            </p>
          </div>
          <button
            onClick={() => window.open(whatsappUrl(), '_blank', 'noopener,noreferrer')}
            className="btn-primary flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-xl text-sm whitespace-nowrap cursor-pointer flex-shrink-0"
            aria-label="Solicitar diagnóstico via WhatsApp"
          >
            Solicitar Diagnóstico <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
