import { useEffect, useState } from 'react';
import { TrendingUp, Clock, ShieldCheck, Zap } from 'lucide-react';
import { useInView } from '../utils/useInView';

function AnimatedCounter({ target, suffix = '', inView }: { target: number; suffix?: string; inView: boolean }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const step = 16;
    const increment = target / (duration / step);
    const interval = setInterval(() => {
      start += increment;
      if (start >= target) { setValue(target); clearInterval(interval); }
      else setValue(Math.floor(start));
    }, step);
    return () => clearInterval(interval);
  }, [inView, target]);

  return <span>{value}{suffix}</span>;
}

const metrics = [
  {
    icon: <Zap size={22} />,
    color: '#A855F7',
    value: 95,
    suffix: '%',
    label: 'Redução em tarefas manuais',
    desc: 'Média registrada nos projetos de automação entregues',
  },
  {
    icon: <Clock size={22} />,
    color: '#3B82F6',
    value: 10,
    suffix: 'x',
    label: 'Velocidade de processamento',
    desc: 'Comparado ao processo manual equivalente anterior',
  },
  {
    icon: <TrendingUp size={22} />,
    color: '#22D3EE',
    value: 100,
    suffix: '%',
    label: 'Projetos entregues no prazo',
    desc: 'Com milestone definidos e comunicação transparente',
  },
  {
    icon: <ShieldCheck size={22} />,
    color: '#34D399',
    value: 360,
    suffix: '°',
    label: 'Visão de projeto',
    desc: 'Da infraestrutura à camada analítica e de negócios',
  },
];

export default function Metrics() {
  const { ref, inView } = useInView(0.1);

  return (
    <section className="py-20 px-6 relative" style={{ background: 'var(--bg-surface)' }}>
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, i) => (
            <div
              key={metric.label}
              className="stat-badge flex flex-col gap-3"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: `${metric.color}15`, color: metric.color }}
              >
                {metric.icon}
              </div>
              <div>
                <div className="text-3xl font-black font-mono" style={{ color: metric.color }}>
                  <AnimatedCounter target={metric.value} suffix={metric.suffix} inView={inView} />
                </div>
                <div className="text-sm font-semibold mt-0.5" style={{ color: '#F0F4FF' }}>{metric.label}</div>
                <div className="text-xs mt-1 leading-relaxed" style={{ color: '#7C8BA1' }}>{metric.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
