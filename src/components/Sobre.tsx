"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Sobre() {
  const root = useRef<HTMLElement>(null)

  // As peças flutuam em velocidades diferentes, como as pedras da referência.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".float").forEach((el, i) => {
        gsap.to(el, { yPercent: i % 2 ? -22 : 18, rotate: i % 2 ? -6 : 7, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="sobre" className="sobre" ref={root}>
      <span className="bracket">[ Sobre ]</span>
      <h2 data-words>Duas experiências, um só lugar</h2>
      <p className="sobre-p" data-reveal>
        A tradição de 30 anos da Joalheria Brilhante encontra a beleza e o autocuidado, em uma experiência exclusiva em cada detalhe.
      </p>
      <img className="float f1" src="/media/j3.jpg" alt="" width={260} height={460} />
      <img className="float f2" src="/media/j5.jpg" alt="" width={220} height={390} />
      <img className="float f3" src="/media/j2.jpg" alt="" width={200} height={355} />
    </section>
  )
}
