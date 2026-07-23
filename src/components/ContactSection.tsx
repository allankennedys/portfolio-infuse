import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import FadeIn from './FadeIn'
import { ContactButton } from './Buttons'

export default function ContactSection() {
  return (
    <footer
      id="contato"
      className="relative bg-[#0C0C0C] px-6 md:px-10 pt-24 sm:pt-28 md:pt-36 pb-10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 z-0"
        style={{
          width: '90vw',
          height: 500,
          background:
            'radial-gradient(circle at bottom, rgba(47,123,255,0.16) 0%, rgba(12,12,12,0) 65%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-8 sm:gap-10">
        <FadeIn
          as="h2"
          y={40}
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
        >
          Vamos criar
        </FadeIn>
        <FadeIn delay={0.15} y={20}>
          <p
            className="text-[#D7E2EA] font-light max-w-[520px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          >
            Tem um projeto em mente? A gente transforma sua ideia em uma
            experiência digital que vende. Fale com a Infuse.
          </p>
        </FadeIn>
        <FadeIn delay={0.3} y={20}>
          <ContactButton label="Chamar no WhatsApp" />
        </FadeIn>

        <motion.a
          href="mailto:contato@infusesoftware.com"
          whileHover={{ opacity: 0.7 }}
          className="inline-flex items-center gap-1 text-[#D7E2EA] text-sm sm:text-base tracking-wide mt-2"
        >
          contato@infusesoftware.com <ArrowUpRight className="w-4 h-4" />
        </motion.a>
      </div>

      <div className="relative z-10 mt-20 sm:mt-24 flex flex-col sm:flex-row items-center justify-between gap-5 border-t border-white/10 pt-8">
        <a
          href="https://infusesoftware.com"
          target="_blank"
          rel="noopener"
          className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-70"
        >
          <img src="/logo-infuse.svg" alt="Infuse Software" className="h-7 w-auto" />
          <span className="text-[#D7E2EA] font-semibold uppercase tracking-widest text-sm">
            Infuse
          </span>
        </a>

        <a
          href="https://infusesoftware.com"
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 text-[#D7E2EA] text-sm tracking-wide transition-colors duration-200 hover:text-[#2F7BFF]"
        >
          Visite nosso site principal <ArrowUpRight className="w-4 h-4" />
        </a>

        <p className="text-[#D7E2EA]/50 text-xs uppercase tracking-widest text-center">
          © {new Date().getFullYear()} Infuse — Studio de Tecnologia
        </p>
      </div>
    </footer>
  )
}
