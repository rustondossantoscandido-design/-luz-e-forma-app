
import {
  Lightbulb,
  Layers3,
  Bath,
  Hammer,
  ArrowRight,
  MessageCircle,
  Menu,
  X,
  ShieldCheck
} from 'lucide-react'
import { useState } from 'react'

const services = [
  {
    icon: Lightbulb,
    title: 'Luminárias',
    description: 'Iluminação decorativa produzida por encomenda.'
  },
  {
    icon: Layers3,
    title: 'Placas decorativas 3D',
    description: 'Revestimentos para transformar os seus espaços.'
  },
  {
    icon: Bath,
    title: 'Cubas',
    description: 'Cubas decorativas com acabamentos personalizados.'
  },
  {
    icon: Hammer,
    title: 'Drywall',
    description: 'Tectos falsos, divisórias e revestimentos.'
  }
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="app">
      <header className="header">
        <a href="#" className="brand">
          <span className="brand-icon">
            <Lightbulb size={25} />
          </span>
          <span>
            <strong>LUZ E FORMA</strong>
            <small>LUZ QUE DÁ FORMA AO ESPAÇO</small>
          </span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#colecoes" onClick={() => setMenuOpen(false)}>Colecções</a>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
          <a href="#contacto" className="nav-cta">Pedir orçamento</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="eyebrow">DESIGN · INOVAÇÃO · PRODUÇÃO NACIONAL</span>
          <h1>A sua casa,<br />
            <span>com luz e forma.</span>
          </h1>
          <p>
            Luminárias, placas decorativas 3D e cubas
            feitas por encomenda, com instalação em Cuamba.
          </p>
          <div className="hero-actions">
            <a href="#contacto" className="primary-button">
              Pedir orçamento <ArrowRight size={18} />
            </a>
            <a href="#colecoes" className="secondary-button">
              Ver colecções
            </a>
          </div>
          <div className="location">
            <ShieldCheck size={17} />
            Produção nacional · Cuamba, Niassa
          </div>
        </div>
      </section>

      <section className="section" id="colecoes">
        <div className="section-heading">
          <span className="eyebrow">O QUE PRODUZIMOS</span>
          <h2>As nossas colecções</h2>
          <p>Peças por encomenda, pensadas para o seu espaço.</p>
        </div>

        <div className="service-grid">
          {services.slice(0, 3).map((item) => {
            const Icon = item.icon
            return (
              <article className="service-card" key={item.title}>
                <Icon size={30} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href="#contacto">
                  Consultar <ArrowRight size={16} />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section services-section" id="servicos">
        <div className="section-heading">
          <span className="eyebrow">SOLUÇÕES PARA O SEU ESPAÇO</span>
          <h2>Instalação e serviços</h2>
        </div>
        <div className="service-grid">
          {services.slice(3).map((item) => {
            const Icon = item.icon
            return (
              <article className="service-card" key={item.title}>
                <Icon size={30} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href="#contacto">
                  Saber mais <ArrowRight size={16} />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <span className="eyebrow">FALE CONNOSCO</span>
        <h2>Vamos dar forma à sua ideia?</h2>
        <p>Entre em contacto com a equipa Luz e Forma.</p>
        <a
          className="primary-button"
          href="https://wa.me/258862970002"
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={19} />
          Falar pelo WhatsApp
        </a>
        <p className="contact-phone">+258 862 970 002</p>
        <p className="contact-phone">+258 848 758 701</p>
        <p>Bairro Cimento, Cuamba, Niassa, Moçambique</p>
      </section>

      <footer className="footer">
        <strong>LUZ E FORMA</strong>
        <p>© {new Date().getFullYear()} Luz e Forma. Todos os direitos reservados.</p>
        <small>Cuamba · Niassa · Moçambique</small>
      </footer>
    </main>
  )
}
