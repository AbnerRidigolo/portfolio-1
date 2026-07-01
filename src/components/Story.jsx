import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useParallax } from '../hooks/useParallax'

gsap.registerPlugin(ScrollTrigger)


function PhotoPlaceholder() {
  return (
    <div className="relative w-full aspect-[3/4] bg-[#0d0d0d] border border-white/8 rounded-sm overflow-hidden flex flex-col items-center justify-center gap-4">
      {/* Abstract gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/4 via-transparent to-white/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

      {/* Initials circle */}
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/15 flex items-center justify-center relative z-10">
        <span className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-white/50">AR</span>
      </div>

      {/* Replace hint */}
      <span className="relative z-10 text-[10px] tracking-[0.1em] uppercase text-white/20 text-center px-6 leading-[1.6]">
        Substitua pela<br />sua foto aqui
      </span>

      {/* Corner marks */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/15" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/15" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/15" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/15" />
    </div>
  )
}

export default function Story() {
  const sectionRef = useRef(null)
  const textRef   = useRef(null)
  const parallaxRef = useParallax(25, 1)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('[data-story-reveal]', { opacity: 0, y: 22 })
      ScrollTrigger.create({
        trigger: textRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () =>
          gsap.to('[data-story-reveal]', {
            opacity: 1, y: 0,
            duration: 0.7, ease: 'power3.out', stagger: 0.1,
          }),
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="px-5 md:px-10 lg:px-14 py-24 md:py-32 lg:py-40 border-b border-white/8"
    >
      <div className="max-w-[1400px]">

        {/* ── Header ── */}
        <div ref={textRef} className="mb-14 md:mb-20">
          <span data-story-reveal className="text-[11px] tracking-[0.16em] uppercase text-white/30 block mb-4">
            Sobre mim
          </span>
          <h2 data-story-reveal className="text-[clamp(2rem,4.5vw,3.8rem)] font-medium tracking-[-0.025em] leading-[1.08] max-w-3xl">
            A história por trás<br className="hidden sm:block" /> dos dados
          </h2>
        </div>

        {/* ── Main grid: photo + story ── */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16 lg:gap-24 items-start mb-20 md:mb-28">

          {/* Photo */}
          <div ref={parallaxRef} className="will-change-transform max-w-sm md:max-w-none mx-auto md:mx-0">
            <PhotoPlaceholder />
          </div>

          {/* Story text */}
          <div className="flex flex-col gap-6 pt-0 md:pt-4" ref={textRef}>
            <p data-story-reveal className="text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.85] text-white/70 font-light">
              Sou um jovem de 19 que possui experiência em diversas áreas e
              trabalho integrando-as para obter uma visão abrangente e holística
              no desenvolvimento de processos, visando a execução das atividades
              com a máxima excelência. Acredito que a inovação é o pilar
              essencial para o progresso. Por isso, busco superar expectativas,
              propondo soluções verdadeiramente disruptivas e eficientes,
              pensando fora da caixa.
            </p>

            <a
              data-story-reveal
              href="https://wa.me/5511948922212"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 w-fit mt-2 text-[11px] tracking-[0.1em] uppercase border border-white/18 text-white px-5 py-3 hover:bg-white hover:text-black transition-all duration-300 group"
            >
              Vamos conversar
              <svg className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>


      </div>
    </section>
  )
}
