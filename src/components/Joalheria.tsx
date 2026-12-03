import { waLink } from "@/lib/contact"

const PECAS = [
  { key: "j6", titulo: "Pulseiras em ouro", sub: "Joalheria", cls: "c1" },
  { key: "j1", titulo: "Colares", sub: "Joalheria", cls: "c2" },
  { key: "j3", titulo: "Braceletes", sub: "Joalheria", cls: "c3" },
  { key: "j4", titulo: "Vitrine", sub: "Joalheria", cls: "c4" },
  { key: "j5", titulo: "Relógios", sub: "Relojoaria", cls: "c5" },
]

export default function Joalheria() {
  return (
    <section id="joalheria" className="joalheria">
      <div className="sec-head" data-reveal>
        <span className="bracket">[ Joalheria ]</span>
        <h2>Joias, relógios e <em>acessórios.</em></h2>
      </div>
      <div className="jgrid">
        {PECAS.map((p) => (
          <article key={p.key} className={`peca ${p.cls}`} data-reveal>
            <div className="peca-media">
              <video src={`/media/${p.key}.mp4`} poster={`/media/${p.key}.jpg`} autoPlay muted loop playsInline preload="none" />
            </div>
            <div className="peca-meta">
              <div><strong>{p.titulo}</strong><small>{p.sub}</small></div>
              <a className="mini" href={waLink(`Olá! Quero saber mais sobre ${p.titulo.toLowerCase()} da Brilhante Conceito.`)} target="_blank" rel="noopener noreferrer">Perguntar <i>+</i></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
