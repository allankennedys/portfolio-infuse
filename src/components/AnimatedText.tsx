import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: React.CSSProperties
}

interface CharProps {
  char: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  range: [number, number]
}

function Char({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <span className="relative inline-block">
      <span className="opacity-20">{char === ' ' ? ' ' : char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char === ' ' ? ' ' : char}
      </motion.span>
    </span>
  )
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const total = text.length
  const words = text.split(' ')
  let idx = 0

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wi) => {
        // cada palavra é um bloco atômico -> nunca quebra no meio
        const wordEl = (
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((char, ci) => {
              const start = idx / total
              const end = (idx + 1) / total
              idx++
              return (
                <Char key={ci} char={char} progress={scrollYProgress} range={[start, end]} />
              )
            })}
          </span>
        )
        idx++ // conta o espaço entre palavras
        return (
          <span key={wi}>
            {wordEl}
            {wi < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </p>
  )
}
