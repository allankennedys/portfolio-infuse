import FadeIn from './FadeIn'
import AnimatedText from './AnimatedText'
import { ContactButton } from './Buttons'

const ABOUT_TEXT =
  'Somos uma empresa de tecnologia com foco em performance e design. Criamos sites ultrarrápidos, lojas virtuais e automações com inteligência artificial no WhatsApp. Trabalhamos com empresas que querem se destacar, vender mais e operar sem esforço manual. Vamos construir algo incrível juntos!'

export default function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn
            as="h2"
            delay={0}
            y={40}
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Sobre nós
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.1} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
