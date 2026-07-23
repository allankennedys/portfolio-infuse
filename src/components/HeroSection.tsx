import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import FadeIn from './FadeIn'
import Magnet from './Magnet'
import { ContactButton } from './Buttons'

// maior palavra primeiro — a largura é travada pela maior, então nada se desloca
const WORDS = ['convertem', 'encantam', 'escalam', 'vendem']

function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-grid text-left align-bottom overflow-hidden">
      {/* fantasmas: reservam a largura da maior palavra (layout não pula) */}
      {WORDS.map((w) => (
        <span key={w} aria-hidden className="col-start-1 row-start-1 invisible">
          {w}
        </span>
      ))}
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[i]}
          initial={{ y: '0.55em', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-0.55em', opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="col-start-1 row-start-1 bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(100deg, #2F7BFF 0%, #00C2FF 60%, #7fe0ff 100%)',
          }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function HeroSection() {
  return (
    <section
      className="relative z-10 h-screen flex flex-col"
      style={{ overflowX: 'clip' }}
    >
      {/* glow pulsante atrás da logo */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 z-0"
        style={{
          width: '80vw',
          height: '80vw',
          maxWidth: 900,
          maxHeight: 900,
          background:
            'radial-gradient(circle, rgba(47,123,255,0.20) 0%, rgba(47,123,255,0.06) 40%, rgba(12,12,12,0) 70%)',
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* segundo glow, contra-pulsando, dá profundidade */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 z-0"
        style={{
          width: '55vw',
          height: '55vw',
          maxWidth: 620,
          maxHeight: 620,
          background:
            'radial-gradient(circle, rgba(0,194,255,0.12) 0%, rgba(0,194,255,0) 65%)',
        }}
        animate={{ scale: [1.1, 0.95, 1.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Center content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 md:px-10 -mt-6">
        {/* logo flutuando */}
        <FadeIn
          delay={0.15}
          y={30}
          className="w-[170px] sm:w-[220px] md:w-[280px] lg:w-[320px]"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Magnet padding={150} strength={3}>
              <img
                src="/logo-infuse.svg"
                alt="Infuse"
                draggable={false}
                className="w-full h-auto select-none mx-auto"
                style={{ filter: 'drop-shadow(0 20px 60px rgba(47,123,255,0.35))' }}
              />
            </Magnet>
          </motion.div>
        </FadeIn>

        {/* eyebrow */}
        <FadeIn delay={0.35} y={20}>
          <p className="mt-9 sm:mt-11 text-[#7E8A93] font-medium uppercase tracking-[0.35em] text-[0.6rem] sm:text-xs text-center">
            Portfólio
          </p>
        </FadeIn>

        {/* headline com palavra rotativa */}
        <FadeIn delay={0.45} y={24}>
          <h1
            className="mt-3 hero-heading font-black uppercase tracking-tight leading-[0.95] text-center text-[#EEF4F8]"
            style={{ fontSize: 'clamp(2rem, 6.5vw, 5.2rem)' }}
          >
            <span className="whitespace-nowrap">
              sites que <RotatingWord />
            </span>
          </h1>
        </FadeIn>

        {/* CTA no mobile: centralizado abaixo do headline */}
        <FadeIn delay={0.55} y={20} className="sm:hidden mt-8">
          <ContactButton
            label="Quero mais presença digital"
            className="whitespace-nowrap"
          />
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        {/* indicador de scroll */}
        <FadeIn delay={0.6} y={20}>
          <a
            href="#projetos"
            className="flex items-center gap-3 text-[#7E8A93] hover:text-[#D7E2EA] transition-colors duration-200"
          >
            <span className="uppercase tracking-[0.3em] text-[0.6rem] sm:text-xs font-medium hidden sm:inline">
              role para explorar
            </span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2F7BFF]/40"
            >
              <ChevronDown className="w-4 h-4 text-[#2F7BFF]" />
            </motion.span>
          </a>
        </FadeIn>

        <FadeIn delay={0.55} y={20} className="hidden sm:block">
          <ContactButton
            label="Quero mais presença digital"
            className="whitespace-nowrap"
          />
        </FadeIn>
      </div>
    </section>
  )
}
