interface ButtonProps {
  label?: string
  href?: string
  className?: string
}

// WhatsApp oficial da Infuse (55 + DDD 75 + número)
export const WHATSAPP_URL =
  'https://wa.me/5575982938031?text=' +
  encodeURIComponent(
    'Olá! Vim pelo site da Infuse e quero tirar um projeto do papel 🚀',
  )

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.359.101 11.892c0 2.096.546 4.142 1.588 5.945L0 24l6.335-1.652a11.9 11.9 0 005.71 1.454h.006c6.585 0 11.946-5.359 11.949-11.893a11.821 11.821 0 00-3.487-8.46" />
    </svg>
  )
}

// CTA principal — leva pro WhatsApp da Infuse
export function ContactButton({
  label = 'Vamos conversar?',
  href = WHATSAPP_URL,
  className = '',
}: ButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 sm:px-7 sm:py-3.5 font-semibold text-white text-sm sm:text-base text-center leading-snug shadow-[0_10px_30px_-8px_rgba(47,123,255,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-10px_rgba(47,123,255,0.95)] active:translate-y-0 ${className}`}
      style={{
        background:
          'linear-gradient(120deg, #1552E6 0%, #2F7BFF 55%, #00C2FF 100%)',
      }}
    >
      {/* brilho que passa no hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
      <WhatsAppIcon className="relative w-[18px] h-[18px] shrink-0" />
      <span className="relative">{label}</span>
    </a>
  )
}

export function LiveProjectButton({ label = 'Ver Projeto', href = '#', className = '' }: ButtonProps) {
  return (
    <a
      href={href}
      target={href !== '#' ? '_blank' : undefined}
      rel="noreferrer"
      className={`inline-block rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest text-sm sm:text-base px-8 py-3 sm:px-10 sm:py-3.5 transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`}
    >
      {label}
    </a>
  )
}
