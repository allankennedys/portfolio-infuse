import { useEffect, useRef, useState } from 'react'

const IMAGES = [
  '/projetos/institucional-infuse-software.png',
  '/projetos/postline-gestao-de-redes-sociais-inteligente-plataforma.png',
  '/projetos/lima-streaming-area-do-cliente.png',
  '/projetos/lp-bluw-view-tower-empreendimento.png',
  '/projetos/motora-ero-para-oficinas.png',
  '/projetos/site-smart-home-tech-automacao-residencial.png',
  '/projetos/lp-techrise-academy-cursos-programacao.png',
  '/projetos/pluridesk-lp-para-plataforma-de-atendimento.png',
  '/projetos/institucional-centro-medico-e-odontologico-clior.png',
  '/projetos/lojas-virtuais-e-catalogos.png',
  '/projetos/portfolio-ph-creative.png',
  '/projetos/lp-espaco-evoluir-psicanalise.png',
  '/projetos/portfolio-desenvolvedor.png',
]

const ROW1 = IMAGES.slice(0, 7)
const ROW2 = IMAGES.slice(7)

function Tile({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className="rounded-2xl object-cover object-top shrink-0"
      style={{ width: 420, height: 270 }}
    />
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      const value =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(value)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const row1 = [...ROW1, ...ROW1, ...ROW1]
  const row2 = [...ROW2, ...ROW2, ...ROW2]

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 sm:pt-32 md:pt-40 pb-10 overflow-x-clip"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {row1.map((src, i) => (
            <Tile key={`r1-${i}`} src={src} />
          ))}
        </div>
        <div
          className="flex gap-3"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {row2.map((src, i) => (
            <Tile key={`r2-${i}`} src={src} />
          ))}
        </div>
      </div>
    </section>
  )
}
