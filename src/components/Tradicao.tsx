import { waLink } from "@/lib/contact"

const NUMEROS = [
  { n: "30", t: "anos", d: "de tradição da Joalheria Brilhante" },
  { n: "2 em 1", t: "", d: "Joalheria e salão de beleza" },
  { n: "9h–21h", t: "", d: "Funcionamento no Piauí Shopping" },
]

export default function Tradicao() {
  return (
    <section id="tradicao" className="tradicao">
      <div className="tr-txt" data-reveal>
        <span className="bracket">[ Tradição ]</span>
        <h2>Uma história feita com fé e dedicação</h2>
        <p>A Brilhante Conceito inaugurou em 30 de novembro, um novo capítulo da trajetória construída pela Joalheria Brilhante: mais do que realçar a beleza, transformar o cuidado consigo mesma em um momento especial.</p>
        <a className="pill" href={waLink("Olá! Quero conhecer a Brilhante Conceito.")} target="_blank" rel="noopener noreferrer">Conhecer a loja <i>+</i></a>
      </div>
      <div className="tr-strip" data-reveal>
        <video src="/media/j4.mp4" poster="/media/j4.jpg" autoPlay muted loop playsInline preload="none" />
      </div>
      <dl className="tr-nums">
        {NUMEROS.map((x) => (
          <div key={x.n} data-reveal>
            <dt>{x.n} {x.t && <span>{x.t}</span>}</dt>
            <dd>{x.d}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
