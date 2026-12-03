"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.from(".hero .l", { yPercent: 105, duration: 1.2, ease: "power4.out", stagger: 0.06, delay: 0.15 })
      gsap.from(".hero-title span", { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.5 })
      // a foto se dissolve no creme e a palavra escurece, como na referência
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
      tl.to(".hero-media", { opacity: 0, ease: "none" }, 0)
        .to(".hero-word", { color: "#1a1a18", ease: "none" }, 0)
        .to(".hero-title", { color: "#1a1a18", yPercent: -30, ease: "none" }, 0)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="inicio" className="hero" ref={root}>
      <div className="hero-media">
        <video src="/media/hero.mp4" poster="/media/hero.jpg" autoPlay muted loop playsInline preload="auto" />
        <div className="hero-wash" />
      </div>

      <h2 className="hero-title">
        <span className="ln"><span>Joalheria</span></span>
        <span className="ln"><span>e Salão</span></span>
      </h2>
      <a className="pill hero-pill" href="#sobre">Conhecer <i>+</i></a>
      <span className="bracket hero-scroll">[ Role para explorar ]</span>
      <span className="bracket hero-note">Piauí Shopping<br />Picos · PI</span>

      <h1 className="hero-word" aria-label="Brilhante">
        {"Brilhante".split("").map((c, i) => (
          <span key={i} className="mask"><span className="l" aria-hidden="true">{c}</span></span>
        ))}
      </h1>
    </section>
  )
}
