import Diamond from "./Diamond"
import { waLink } from "@/lib/contact"

export default function Nav() {
  return (
    <header className="nav">
      <a href="#inicio" className="nav-logo" aria-label="Brilhante Conceito">
        <Diamond size={18} /> Brilhante
      </a>
      <nav aria-label="Principal">
        <a href="#joalheria">Joalheria</a>
        <a href="#salao">Salão</a>
        <a href="#sobre">Sobre</a>
        <a href={waLink("Olá! Quero agendar minha experiência na Brilhante Conceito.")} target="_blank" rel="noopener noreferrer" className="nav-cta">[ Agendar ]</a>
      </nav>
    </header>
  )
}
