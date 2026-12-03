"use client"

import { useState } from "react"
import Diamond from "./Diamond"
import { HORARIO, INSTAGRAM, LOCAL, waLink } from "@/lib/contact"

export default function Footer() {
  const [nome, setNome] = useState("")

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Olá! Sou ${nome.trim() || "uma cliente"} e quero agendar minha experiência na Brilhante Conceito.`
    window.open(waLink(msg), "_blank", "noopener,noreferrer")
  }

  return (
    <footer className="footer" id="contato">
      <div className="f-cols">
        <div>
          <h4>Loja</h4>
          <p>{LOCAL}</p>
          <p className="dim">{HORARIO}</p>
        </div>
        <div>
          <h4>Atendimento</h4>
          <a href={waLink("Olá! Vim pelo site da Brilhante Conceito.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <p className="dim">Joalheria e salão</p>
        </div>
        <div>
          <h4>Siga</h4>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <form className="f-form" onSubmit={enviar}>
          <h4>Agende sua experiência</h4>
          <p className="dim">Diga seu nome e continue a conversa pelo WhatsApp.</p>
          <div className="f-input">
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" aria-label="Seu nome" autoComplete="name" />
            <button type="submit" className="pill dark"><i>+</i> Enviar</button>
          </div>
        </form>
      </div>

      <div className="f-line">
        <span>© {new Date().getFullYear()} Brilhante Conceito. Todos os direitos reservados.</span>
        <span style={{ opacity: 0.6 }}>Desenvolvido por <b>MarcosLab</b></span>
        <a href="#inicio" className="bracket">[ Voltar ao topo ]</a>
      </div>

      <div className="f-word" aria-hidden="true">
        <span>Brilhante</span>
        <Diamond className="f-gem" size={90} />
      </div>
    </footer>
  )
}
