import { BookOpen, Briefcase, Network, BarChart3, CheckCircle2 } from 'lucide-react';
import { useInView } from '../utils/useInView';

const teamMembers = [
  {
    initials: 'FL',
    name: 'Fundador & Tech Lead',
    role: 'Engenharia, Arquitetura & Dados',
    color: '#7C3AED',
    colorBg: 'rgba(124,58,237,0.12)',
    bio: 'Formação híbrida em Redes de Computadores e Ciência de Dados. Transita com fluência entre infraestrutura de TI, automação de processos e inteligência analítica — garantindo visão 360° em cada projeto.',
    tags: ['Python', 'Redes', 'SQL', 'RPA', 'APIs', 'Power BI'],
    highlights: [
      'Arquitetura de sistemas corporativos',
      'Liderança técnica de projetos complexos',
      'Especialista em automação e dados',
    ],
  },
  {
    initials: 'LM',
    name: 'Lima — Sócio Operacional',
    role: 'Operações & Conteúdo',
    color: '#3B82F6',
    colorBg: 'rgba(59,130,246,0.12)',
    bio: 'Responsável pela gestão operacional e estratégia de conteúdo. Garante a entrega de projetos com excelência, alinhando expectativas de clientes com a capacidade técnica da equipe.',
    tags: ['Gestão', 'Conteúdo', 'Projetos', 'Estratégia'],
    highlights: [
      'Coordenação de projetos end-to-end',
      'Relacionamento e atendimento B2B',
      'Estratégia de conteúdo técnico',
    ],
  },
];

const differentials = [
  {
    icon: <Network size={20} />,
    title: 'Visão Infraestrutura ↔ Dados',
    desc: 'Raras vezes uma empresa domina tanto a camada de redes quanto a camada analítica. Na FLIMAS, essa dualidade é o nosso diferencial competitivo.',
    color: '#A855F7',
  },
  {
    icon: <BarChart3 size={20} />,
    title: 'ROI Mensurável',
    desc: 'Não entregamos tecnologia por tecnologia. Cada projeto tem métricas de resultado definidas antes do início e monitoradas ao longo da execução.',
    color: '#3B82F6',
  },
  {
    icon: <Briefcase size={20} />,
    title: 'Modelo de Parceria',
    desc: 'Atuamos como parceiros estratégicos de TI, não como fornecedores pontuais. Entendemos o seu negócio antes de propor qualquer solução.',
    color: '#22D3EE',
  },
  {
    icon: <BookOpen size={20} />,
    title: 'Ecossistema Próprio',
    desc: 'O Flimas Workspace é prova viva da nossa capacidade técnica: construímos nossas próprias ferramentas antes de construir as suas.',
    color: '#34D399',
  },
];

const timeline = [
  { year: '2020', event: 'Fundação da FLIMAS com foco em automação Python e VBA para empresas locais.' },
  { year: '2021', event: 'Expansão para desenvolvimento de sistemas web e integração de APIs corporativas.' },
  { year: '2022', event: 'Lançamento do módulo SAP Scripting e primeiras entregas de BI com Power BI.' },
  { year: '2023', event: 'Desenvolvimento do Flimas Workspace, ecossistema próprio de produtividade.' },
  { year: '2024', event: 'Consolidação como referência em automação B2B com portfólio multi-segmento.' },
];

export default function About() {
  const { ref, inView } = useInView(0.05);

  return (
    <section id="sobre" className="py-24 px-6 relative" style={{ background: 'var(--bg-primary)' }}>
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full max-w-4xl"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)' }}
      />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section header */}
        <div
          className="text-center mb-16"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease' }}
        >
          <span className="text-xs font-mono tracking-widest uppercase mb-3 block" style={{ color: '#7C3AED' }}>
            // Sobre a Operação
          </span>
          <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4" style={{ color: '#F0F4FF' }}>
            Quem opera a <span className="gradient-text">FLIMAS</span>
          </h2>
          <p className="text-base max-w-lg mx-auto leading-relaxed" style={{ color: '#64748B' }}>
            Uma equipe técnica enxuta e de alta performance, com domínio completo sobre o ciclo de vida de projetos digitais complexos.
          </p>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {teamMembers.map((member, i) => (
            <div
              key={member.name}
              className="glass-card rounded-2xl p-6"
              style={{
                border: `1px solid ${member.colorBg.replace('0.12', '0.3')}`,
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.7s ease ${i * 0.15}s`,
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                {/* Avatar */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${member.color}22, ${member.color}44)`,
                    border: `2px solid ${member.color}44`,
                    color: member.color,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-bold text-base" style={{ color: '#F0F4FF' }}>{member.name}</h3>
                  <p className="text-sm" style={{ color: member.color }}>{member.role}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-4" style={{ color: '#64748B' }}>{member.bio}</p>

              {/* Highlights */}
              <ul className="flex flex-col gap-1.5 mb-4">
                {member.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm" style={{ color: '#94A3B8' }}>
                    <CheckCircle2 size={13} style={{ color: member.color, flexShrink: 0 }} />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {member.tags.map(tag => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Differentials grid */}
        <div
          className="mb-20"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease 0.3s' }}
        >
          <h3 className="text-xl font-bold text-center mb-8" style={{ color: '#F0F4FF' }}>
            Por que a FLIMAS é diferente
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {differentials.map((diff, i) => (
              <div
                key={diff.title}
                className="glass-card rounded-xl p-5 service-card"
                style={{
                  border: `1px solid rgba(30,45,69,0.8)`,
                  opacity: inView ? 1 : 0,
                  transition: `opacity 0.5s ease ${0.4 + i * 0.1}s`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                  style={{ background: `${diff.color}15`, color: diff.color }}
                >
                  {diff.icon}
                </div>
                <h4 className="font-semibold text-sm mb-2" style={{ color: '#F0F4FF' }}>{diff.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>{diff.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div
          className="max-w-2xl mx-auto"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease 0.5s' }}
        >
          <h3 className="text-xl font-bold text-center mb-10" style={{ color: '#F0F4FF' }}>
            Nossa Trajetória
          </h3>
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-5 top-2 bottom-2 w-px"
              style={{ background: 'linear-gradient(180deg, rgba(124,58,237,0.5), rgba(37,99,235,0.2))' }}
            />
            <div className="flex flex-col gap-8">
              {timeline.map((item, i) => (
                <div key={item.year} className="flex items-start gap-6 relative">
                  <div className="timeline-dot z-10 mt-1" />
                  <div
                    style={{
                      opacity: inView ? 1 : 0,
                      transform: inView ? 'translateX(0)' : 'translateX(-20px)',
                      transition: `all 0.6s ease ${0.6 + i * 0.1}s`,
                    }}
                  >
                    <span
                      className="text-xs font-mono font-bold mb-1 block"
                      style={{ color: '#7C3AED' }}
                    >
                      {item.year}
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
