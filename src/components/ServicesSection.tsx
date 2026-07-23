import FadeIn from './FadeIn'

const SERVICES = [
  {
    n: '01',
    name: 'Sites Ultrarrápidos',
    desc: 'Sites institucionais e landing pages de alta performance, otimizados para SEO e conversão, com carregamento instantâneo e design que transmite autoridade.',
  },
  {
    n: '02',
    name: 'Lojas Virtuais',
    desc: 'E-commerces e catálogos completos, com checkout fluido, gestão de produtos e integração com meios de pagamento para você vender 24 horas por dia.',
  },
  {
    n: '03',
    name: 'Automações com IA',
    desc: 'Agentes de inteligência artificial no WhatsApp que qualificam leads, respondem clientes e agendam atendimentos automaticamente, sem esforço manual.',
  },
  {
    n: '04',
    name: 'Sistemas & Plataformas',
    desc: 'Painéis, áreas de cliente e sistemas web sob medida para o seu negócio, com arquitetura escalável e uma experiência de uso impecável.',
  },
  {
    n: '05',
    name: 'Identidade & UX Design',
    desc: 'Identidades visuais e interfaces modernas, focadas em usabilidade, tipografia e uma presença de marca clara e memorável.',
  },
]

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Serviços
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((s, i) => (
          <FadeIn
            key={s.n}
            delay={i * 0.1}
            y={30}
            className="flex items-start gap-4 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12"
            style={{ borderTop: '1px solid rgba(12, 12, 12, 0.15)' }}
          >
            <span
              className="font-black text-[#0C0C0C] leading-none shrink-0"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {s.n}
            </span>
            <div className="flex flex-col gap-3 pt-1 sm:pt-2 md:pt-3">
              <h3
                className="font-medium uppercase text-[#0C0C0C] leading-tight"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {s.name}
              </h3>
              <p
                className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
              >
                {s.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
