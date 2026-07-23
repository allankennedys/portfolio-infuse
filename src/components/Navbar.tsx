import { useEffect, useState } from 'react'
import { ContactButton } from './Buttons'

const NAV = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0C0C0C]/70 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-10 py-4 md:py-5">
        <a href="#" className="flex items-center gap-2 shrink-0">
          <img src="/logo-infuse.svg" alt="Infuse" className="h-7 md:h-8 w-auto" />
          <span className="text-[#D7E2EA] font-semibold uppercase tracking-widest text-xs md:text-sm hidden sm:inline">
            Infuse
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm transition-opacity duration-200 hover:opacity-70"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <ContactButton label="WhatsApp" className="!px-5 !py-2.5 !text-xs sm:!text-sm" />
      </div>
    </nav>
  )
}
