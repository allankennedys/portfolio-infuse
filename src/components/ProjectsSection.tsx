import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface Project {
  n: string
  name: string
  category: string
  image: string
}

const PROJECTS: Project[] = [
  {
    n: '01',
    name: 'Blue View Tower',
    category: 'Empreendimento',
    image: '/projetos/lp-bluw-view-tower-empreendimento.png',
  },
  {
    n: '02',
    name: 'Pluridesk',
    category: 'Plataforma de Atendimento',
    image: '/projetos/pluridesk-lp-para-plataforma-de-atendimento.png',
  },
  {
    n: '03',
    name: 'Lima Streaming',
    category: 'Área do Cliente',
    image: '/projetos/lima-streaming-area-do-cliente.png',
  },
  {
    n: '04',
    name: 'Postline',
    category: 'Plataforma SaaS',
    image: '/projetos/postline-gestao-de-redes-sociais-inteligente-plataforma.png',
  },
  {
    n: '05',
    name: 'TechRise Academy',
    category: 'Cursos Online',
    image: '/projetos/lp-techrise-academy-cursos-programacao.png',
  },
  {
    n: '06',
    name: 'Motora ERP',
    category: 'Sistema Automotivo',
    image: '/projetos/motora-ero-para-oficinas.png',
  },
  {
    n: '07',
    name: 'Clínica Clior',
    category: 'Centro Médico & Odonto',
    image: '/projetos/institucional-centro-medico-e-odontologico-clior.png',
  },
  {
    n: '08',
    name: 'Espaço Evoluir',
    category: 'Psicanálise',
    image: '/projetos/lp-espaco-evoluir-psicanalise.png',
  },
  {
    n: '09',
    name: 'Lojas Virtuais',
    category: 'E-commerce & Catálogos',
    image: '/projetos/lojas-virtuais-e-catalogos.png',
  },
  {
    n: '10',
    name: 'PH Creative',
    category: 'Portfólio Criativo',
    image: '/projetos/portfolio-ph-creative.png',
  },
  {
    n: '11',
    name: 'Infuse Software',
    category: 'Site Institucional',
    image: '/projetos/institucional-infuse-software.png',
  },
  {
    n: '12',
    name: 'Filmora Agência',
    category: 'Audiovisual',
    image: '/projetos/filmora-agendia-audiovisual.png',
  },
  {
    n: '13',
    name: 'Smart Home Tech',
    category: 'Automação Residencial',
    image: '/projetos/site-smart-home-tech-automacao-residencial.png',
  },
  {
    n: '14',
    name: 'Portfólio Dev',
    category: 'Portfólio',
    image: '/projetos/portfolio-desenvolvedor.png',
  },
]

interface CardProps {
  project: Project
  index: number
  total: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}

function ProjectCard({ project, index, total, progress }: CardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.018
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])

  return (
    <div className="sticky top-24 md:top-28 h-[86vh] flex items-start justify-center">
      <motion.div
        style={{ scale, top: `${index * 16}px` }}
        className="group relative w-full max-w-5xl overflow-hidden rounded-[24px] md:rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-[#161616] to-[#0d0d0d] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]"
      >
        {/* legenda no topo (fica visível no empilhamento) */}
        <div className="flex items-center justify-between gap-6 px-6 sm:px-8 md:px-10 pt-6 md:pt-7 pb-5">
          <div className="min-w-0">
            <span className="block text-[#2F7BFF] uppercase tracking-[0.22em] text-[0.65rem] sm:text-xs font-medium">
              {project.category}
            </span>
            <h3
              className="mt-1.5 text-[#F5F7FA] font-semibold tracking-tight leading-none truncate"
              style={{ fontSize: 'clamp(1.4rem, 3vw, 2.4rem)' }}
            >
              {project.name}
            </h3>
          </div>
          <span
            className="font-semibold text-white/10 leading-none shrink-0 tabular-nums"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
          >
            {project.n}
          </span>
        </div>

        {/* área de altura fixa: cards iguais; imagens mais largas sobram espaço embaixo (sem cortar) */}
        <div className="relative aspect-[5/3] overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="projetos"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-10"
    >
      <h2
        className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-10 sm:mb-14 md:mb-20"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projetos
      </h2>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((p, i) => (
          <ProjectCard
            key={p.n}
            project={p}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}
