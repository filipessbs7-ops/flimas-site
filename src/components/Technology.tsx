import { useEffect, useState } from 'react';
import { FileText, Table2, Code2, Image, Layers, Terminal } from 'lucide-react';
import { useInView } from '../utils/useInView';

const wsApps = [
  {
    icon: <FileText size={16} />,
    name: 'Flimas Docs',
    desc: 'Edição colaborativa de documentos',
    color: '#60A5FA',
    active: false,
  },
  {
    icon: <Table2 size={16} />,
    name: 'Sheets',
    desc: 'Planilhas inteligentes com fórmulas',
    color: '#34D399',
    active: true,
  },
  {
    icon: <Code2 size={16} />,
    name: 'Code',
    desc: 'Editor de código com syntax highlight',
    color: '#A855F7',
    active: false,
  },
  {
    icon: <Image size={16} />,
    name: 'Studio',
    desc: 'Edição e design de imagens',
    color: '#F59E0B',
    active: false,
  },
];

const capabilities = [
  { label: 'Automação & RPA', pct: 95, color: '#A855F7' },
  { label: 'Desenvolvimento Full Stack', pct: 90, color: '#3B82F6' },
  { label: 'Integração de APIs', pct: 92, color: '#22D3EE' },
  { label: 'Business Intelligence', pct: 88, color: '#34D399' },
  { label: 'Banco de Dados & SQL', pct: 91, color: '#F59E0B' },
];

const techStack = [
  { group: 'Automação', items: ['Python', 'VBA', 'VBS', 'Java', 'SAP Script'] },
  { group: 'Backend & BD', items: ['Node.js', 'PostgreSQL', 'MySQL', 'SQL Server', 'REST APIs'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { group: 'Dados & BI', items: ['Power BI', 'Metabase', 'Postman', 'ETL', 'JSON'] },
  { group: 'Infraestrutura', items: ['Docker', 'Linux', 'Redes TCP/IP', 'VPN', 'SSH'] },
];

function WorkspaceMockup({ inView }: { inView: boolean }) {
  const [activeApp, setActiveApp] = useState(1);
  const [typedCode, setTypedCode] = useState('');

  const codeSnippet = `# FLIMAS RPA Engine v2.4
import flimas.rpa as rpa
import pandas as pd

# Conectar ao ERP corporativo
session = rpa.connect(
  host="erp.client.com",
  auth="token_secure"
)

# Extrair e processar dados
df = session.extract(
  module="FI", report="MB51"
)
df_clean = rpa.transform(df)

# Carregar no Data Warehouse
rpa.load(df_clean, "dw.staging")
print("✓ Pipeline concluído.")`;

  useEffect(() => {
    if (!inView || activeApp !== 2) { setTypedCode(''); return; }
    let i = 0;
    setTypedCode('');
    const interval = setInterval(() => {
      i++;
      setTypedCode(codeSnippet.slice(0, i * 3));
      if (i * 3 >= codeSnippet.length) clearInterval(interval);
    }, 25);
    return () => clearInterval(interval);
  }, [inView, activeApp]);

  const app = wsApps[activeApp];

  return (
    <div className="ws-window w-full max-w-xl mx-auto" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.97)', transition: 'all 0.8s cubic-bezier(.22,.68,0,1.2) 0.2s' }}>
      {/* Title bar */}
      <div className="ws-titlebar">
        <div className="ws-dot" style={{ background: '#EF4444' }} />
        <div className="ws-dot" style={{ background: '#F59E0B' }} />
        <div className="ws-dot" style={{ background: '#22C55E' }} />
        <div className="flex-1 flex justify-center">
          <span className="text-xs font-mono" style={{ color: '#7C8BA1' }}>
            Flimas Workspace — {app.name}
          </span>
        </div>
        <Layers size={14} style={{ color: '#7C8BA1' }} />
      </div>

      {/* Tab bar */}
      <div className="flex border-b" style={{ background: '#0D1220', borderColor: 'rgba(30,45,69,0.8)' }}>
        {wsApps.map((a, i) => (
          <button
            key={a.name}
            onClick={() => setActiveApp(i)}
            className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium transition-all cursor-pointer border-b-2"
            style={{
              color: activeApp === i ? a.color : '#475569',
              borderBottomColor: activeApp === i ? a.color : 'transparent',
              background: activeApp === i ? 'rgba(255,255,255,0.03)' : 'transparent',
            }}
          >
            <span style={{ color: activeApp === i ? a.color : '#475569' }}>{a.icon}</span>
            {a.name}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="p-4 min-h-64" style={{ background: '#080C14' }}>
        {activeApp === 2 ? (
          /* Code editor view */
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Terminal size={12} style={{ color: '#A855F7' }} />
              <span className="text-xs font-mono" style={{ color: '#7C8BA1' }}>rpa_pipeline.py</span>
              <span className="ml-auto text-xs font-mono" style={{ color: '#34D399' }}>● Python</span>
            </div>
            <pre
              className="text-xs leading-relaxed overflow-x-auto font-mono"
              style={{ color: '#94A3B8', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}
            >
              {typedCode || codeSnippet.slice(0, 40)}
              <span className="animate-blink" style={{ color: '#A855F7' }}>█</span>
            </pre>
          </div>
        ) : activeApp === 1 ? (
          /* Sheets view */
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Table2 size={12} style={{ color: '#34D399' }} />
              <span className="text-xs font-mono" style={{ color: '#7C8BA1' }}>relatorio_operacional.xlsx</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(30,45,69,0.8)' }}>
                    {['Processo', 'Status', 'Exec/dia', 'Economia'].map(h => (
                      <th key={h} className="text-left py-1.5 px-2" style={{ color: '#7C8BA1' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['NF Entrada', '● Ativo', '1.240', 'R$ 8.4k'],
                    ['Conciliação', '● Ativo', '580', 'R$ 5.1k'],
                    ['Relatório SAP', '● Ativo', '96', 'R$ 3.2k'],
                    ['Coleta ERP', '○ Pausado', '—', 'R$ 2.0k'],
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(30,45,69,0.3)', color: i < 3 ? '#94A3B8' : '#475569' }}>
                      {row.map((cell, j) => (
                        <td key={j} className="py-1.5 px-2" style={{ color: j === 1 ? (i < 3 ? '#34D399' : '#64748B') : undefined }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-3 flex items-center gap-2 px-2">
                <span className="text-xs" style={{ color: '#7C8BA1' }}>Total mensal automatizado:</span>
                <span className="text-xs font-bold" style={{ color: '#34D399' }}>R$ 225.600</span>
              </div>
            </div>
          </div>
        ) : activeApp === 0 ? (
          /* Docs view */
          <div className="px-2">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={12} style={{ color: '#60A5FA' }} />
              <span className="text-xs font-mono" style={{ color: '#7C8BA1' }}>proposta_tecnica_v2.docx</span>
            </div>
            <div className="space-y-2">
              <div className="h-4 rounded" style={{ background: 'rgba(96,165,250,0.15)', width: '75%' }} />
              <div className="h-3 rounded" style={{ background: 'rgba(71,85,105,0.4)', width: '100%' }} />
              <div className="h-3 rounded" style={{ background: 'rgba(71,85,105,0.4)', width: '90%' }} />
              <div className="h-3 rounded" style={{ background: 'rgba(71,85,105,0.4)', width: '95%' }} />
              <div className="h-3 rounded mt-4" style={{ background: 'rgba(96,165,250,0.1)', width: '60%' }} />
              <div className="h-3 rounded" style={{ background: 'rgba(71,85,105,0.3)', width: '85%' }} />
              <div className="h-3 rounded" style={{ background: 'rgba(71,85,105,0.3)', width: '70%' }} />
            </div>
          </div>
        ) : (
          /* Studio view */
          <div className="px-2">
            <div className="flex items-center gap-2 mb-3">
              <Image size={12} style={{ color: '#F59E0B' }} />
              <span className="text-xs font-mono" style={{ color: '#7C8BA1' }}>dashboard_design.fig</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { bg: 'linear-gradient(135deg,#7C3AED,#2563EB)', h: '64px' },
                { bg: 'rgba(34,211,238,0.15)', h: '64px' },
                { bg: 'rgba(245,158,11,0.15)', h: '32px' },
                { bg: 'rgba(52,211,153,0.15)', h: '32px' },
                { bg: 'rgba(168,85,247,0.15)', h: '48px' },
                { bg: 'rgba(96,165,250,0.15)', h: '48px' },
              ].map((el, i) => (
                <div key={i} className="rounded-lg" style={{ background: el.bg, height: el.h }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Status bar */}
      <div className="px-4 py-2 flex items-center gap-4 border-t" style={{ background: '#0D1220', borderColor: 'rgba(30,45,69,0.6)' }}>
        <span className="text-xs font-mono" style={{ color: '#34D399' }}>● Conectado</span>
        <span className="text-xs font-mono" style={{ color: '#7C8BA1' }}>Flimas Workspace v2.4.1</span>
        <span className="ml-auto text-xs font-mono" style={{ color: '#7C8BA1' }}>Licença Corporativa</span>
      </div>
    </div>
  );
}

export default function Technology() {
  const { ref: sectionRef, inView } = useInView(0.05);

  return (
    <section id="tecnologia" className="py-24 px-6 relative overflow-hidden" style={{ background: 'var(--bg-surface)' }}>
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }}
      />

      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease' }}
        >
          <span className="text-xs font-mono tracking-widest uppercase mb-3 block" style={{ color: '#7C3AED' }}>
            // Ecossistema Próprio
          </span>
          <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4" style={{ color: '#F0F4FF' }}>
            <span className="gradient-text">Flimas Workspace</span>
          </h2>
          <p className="text-base max-w-lg mx-auto leading-relaxed" style={{ color: '#64748B' }}>
            Um ecossistema próprio de produtividade que demonstra nossa maturidade técnica e capacidade de construir soluções digitais completas.
          </p>
        </div>

        {/* Main content: Mockup + capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Workspace mockup */}
          <WorkspaceMockup inView={inView} />

          {/* Capabilities */}
          <div
            className="flex flex-col gap-6"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(40px)', transition: 'all 0.8s ease 0.3s' }}
          >
            <div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#F0F4FF' }}>Capacidade Técnica Comprovada</h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#64748B' }}>
                Nossa stack cobre o ciclo completo de um projeto: da infraestrutura à inteligência analítica.
              </p>
            </div>
            {capabilities.map((cap, i) => (
              <div key={cap.label} style={{ opacity: inView ? 1 : 0, transition: `opacity 0.5s ease ${0.4 + i * 0.1}s` }}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm font-medium" style={{ color: '#94A3B8' }}>{cap.label}</span>
                  <span className="text-sm font-bold font-mono" style={{ color: cap.color }}>{cap.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(30,45,69,0.8)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: cap.color,
                      width: inView ? `${cap.pct}%` : '0%',
                      transition: `width 1.2s cubic-bezier(.22,.68,0,1.2) ${0.5 + i * 0.12}s`,
                      boxShadow: `0 0 10px ${cap.color}60`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s ease 0.5s' }}
        >
          {techStack.map((group) => (
            <div
              key={group.group}
              className="glass-card rounded-xl p-4"
              style={{ border: '1px solid rgba(30,45,69,0.8)' }}
            >
              <p className="text-xs font-mono font-semibold mb-3 pb-2 border-b" style={{ color: '#7C3AED', borderColor: 'rgba(30,45,69,0.8)' }}>
                {group.group}
              </p>
              <ul className="flex flex-col gap-1.5">
                {group.items.map(item => (
                  <li key={item} className="text-xs" style={{ color: '#64748B' }}>
                    <span style={{ color: '#7C8BA1' }}>›</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
