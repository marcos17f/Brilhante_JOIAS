import { waLink } from "@/lib/contact"

const SERVICOS = [
  { n: "01", t: "Escovas", d: "Avulsas ou por plano mensal, na Assinatura Brilhante." },
  { n: "02", t: "Hidratação", d: "Cuidado para manter o dia a dia em dia." },
  { n: "03", t: "Sobrancelhas", d: "Design e acabamento." },
  { n: "04", t: "Manicure e pedicure", d: "Mãos e pés com sofisticação." },
]

export default function Salao() {
  return (
    <section id="salao" className="salao">
      <span className="bracket" data-reveal>[ Salão ]</span>
      <h2 data-reveal>Cuidado em cada detalhe,<br /><em>do começo ao fim.</em></h2>

      <div className="servicos">
        {SERVICOS.map((s) => (
          <div key={s.n} className="servico" data-reveal>
            <span>{s.n}</span>
            <strong>{s.t}</strong>
            <p>{s.d}</p>
          </div>
        ))}
      </div>

      <div className="salao-media">
        <video src="/media/s1.mp4" poster="/media/s1.jpg" autoPlay muted loop playsInline preload="none" data-reveal />
        <video src="/media/s2.mp4" poster="/media/s2.jpg" autoPlay muted loop playsInline preload="none" data-reveal />
        <div className="assinatura" data-reveal>
          <span className="bracket">[ Assinatura Brilhante ]</span>
          <p>Planos mensais de escovas para manter seus cuidados sempre em dia.</p>
          <a className="pill" href={waLink("Olá! Quero saber mais sobre a Assinatura Brilhante.")} target="_blank" rel="noopener noreferrer">Saber mais <i>+</i></a>
        </div>
      </div>
    </section>
  )
}
