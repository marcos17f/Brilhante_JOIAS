import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Sobre from "@/components/Sobre"
import Joalheria from "@/components/Joalheria"
import Tradicao from "@/components/Tradicao"
import Salao from "@/components/Salao"
import Footer from "@/components/Footer"
import WhatsAppChat from "@/components/WhatsAppChat"
import ScrollSetup from "@/components/ScrollSetup"

export default function Home() {
  return (
    <>
      <ScrollSetup />
      <Nav />
      <main>
        <Hero />
        <Sobre />
        <Joalheria />
        <Tradicao />
        <Salao />
      </main>
      <Footer />
      <WhatsAppChat />
    </>
  )
}
