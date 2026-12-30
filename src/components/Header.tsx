import { useState, useEffect } from 'react';
import { Menu, X, Zap, MessageCircle } from 'lucide-react';
import { cn } from '../utils/cn';
import { whatsappUrl } from '../utils/contact';

const navLinks = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Tecnologia', href: '#tecnologia' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    setMenuOpen(false);
    window.open(whatsappUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled ? 'nav-blur py-3' : 'py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group"
          aria-label="FLIMAS — Início"
        >
          <div className="relative">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center glow-purple"
              style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #2563EB 100%)' }}
            >
              <Zap size={18} className="text-white" fill="white" aria-hidden="true" />
            </div>
            <div
              className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #2563EB)', filter: 'blur(8px)' }}
              aria-hidden="true"
            />
          </div>
          <span
            className="text-xl font-black tracking-widest"
            style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.18em' }}
          >
            <span className="gradient-text">FLIMAS</span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer hover:bg-[rgba(124,58,237,0.08)]"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--text-secondary)')}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA — WhatsApp direto */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={openWhatsApp}
            className="btn-primary flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
            aria-label="Falar com especialista no WhatsApp"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Falar com Especialista
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: 'var(--text-secondary)' }}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={cn(
          'mobile-menu md:hidden absolute top-full left-0 right-0',
          menuOpen ? 'open' : 'closed'
        )}
      >
        <div
          className="nav-blur border-t mx-4 mt-1 rounded-xl overflow-hidden"
          style={{ borderColor: 'rgba(30,45,69,0.5)' }}
        >
          <div className="p-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text-primary)';
                  (e.target as HTMLElement).style.background = 'rgba(124,58,237,0.1)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text-secondary)';
                  (e.target as HTMLElement).style.background = 'transparent';
                }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={openWhatsApp}
              className="btn-primary flex items-center justify-center gap-2 text-white text-sm font-semibold px-5 py-3 rounded-lg mt-2 cursor-pointer"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Falar com Especialista
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
