import { Zap, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Soluções: [
    { label: 'Automação RPA', href: '#solucoes' },
    { label: 'Desenvolvimento Web', href: '#solucoes' },
    { label: 'Integração de APIs', href: '#solucoes' },
    { label: 'Business Intelligence', href: '#solucoes' },
  ],
  Empresa: [
    { label: 'Sobre a FLIMAS', href: '#sobre' },
    { label: 'Flimas Workspace', href: '#tecnologia' },
    { label: 'Contato', href: '#contato' },
    { label: 'Diagnóstico Gratuito', href: '#contato' },
  ],
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const navigate = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#050810', borderTop: '1px solid rgba(30,45,69,0.5)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2.5 mb-4 cursor-pointer group"
              aria-label="FLIMAS — Voltar ao topo"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #2563EB 100%)' }}
              >
                <Zap size={18} className="text-white" fill="white" aria-hidden="true" />
              </div>
              <span
                className="text-xl font-black gradient-text"
                style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.18em' }}
              >
                FLIMAS
              </span>
            </button>
            <p className="text-sm leading-relaxed max-w-xs mb-6" style={{ color: '#7C8BA1' }}>
              Transformamos necessidades de negócio em produtos digitais e automações inteligentes. Tecnologia que escala operações B2B.
            </p>
            {/* Tagline */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono"
              style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)', color: '#7C3AED' }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: '#7C3AED' }} />
              Disponível para novos projetos
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-mono font-semibold mb-4 tracking-wider uppercase" style={{ color: '#94A3B8' }}>
                {group}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-sm transition-colors cursor-pointer text-left flex items-center gap-1 group"
                      style={{ color: '#7C8BA1' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#94A3B8')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#7C8BA1')}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-8" style={{ background: 'rgba(30,45,69,0.5)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: '#64748B' }}>
            © {new Date().getFullYear()} FLIMAS Tecnologia. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono" style={{ color: '#64748B' }}>
              Feito com{' '}
            </span>
            <span className="tech-tag text-xs">React</span>
            <span className="tech-tag text-xs">TypeScript</span>
            <span className="tech-tag text-xs">Tailwind</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-all px-3 py-1.5 rounded-lg btn-outline"
            style={{ color: '#94A3B8' }}
            aria-label="Voltar ao topo da página"
          >
            Voltar ao topo <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
