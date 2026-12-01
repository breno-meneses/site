import { useState } from 'react'

function Arrow() {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <path d="M5 14h17M16 7l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <header className="nav-shell">
        <a className="brand" href="#top" aria-label="new tech, início">
          <img className="brand-logo" src="/Logo.png" alt="new tech" />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navegação principal">
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre nós</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
          <a className="nav-buy" href="#comprar" onClick={() => setMenuOpen(false)}>Comprar <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="grid-lines" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span>Nova edição</span> Janeiro 2026 · nº 01</p>
          <h1>TECNOLOGIA<br />COM<br /><em>HISTÓRIA.</em></h1>
          <p className="hero-description">
            Uma viagem pelas máquinas, ideias e pessoas que deram forma ao mundo digital.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#comprar">Comprar edição <Arrow /></a>
          </div>
        </div>

        <div className="hero-art" aria-label="Capa da primeira edição da revista new tech">
          <img
            className="cover-image"
            src="/Capa.png"
            alt="Capa da primeira edição da revista new tech"
          />
        </div>
      </section>

      <section className="ticker" aria-label="Temas da edição">
        <div>
          <span>MEMÓRIA</span><b>✦</b><span>CULTURA DIGITAL</span><b>✦</b>
          <span>DESIGN</span><b>✦</b><span>TECNOLOGIA</span><b>✦</b>
          <span>MEMÓRIA</span><b>✦</b><span>CULTURA DIGITAL</span>
        </div>
      </section>

      <section className="manifesto" id="sobre">
        <img className="manifesto-mark" src="/RevistaLogo.png" alt="new tech" />
        <div className="manifesto-copy">
          <p className="eyebrow">01 / SOBRE A REVISTA</p>
          <h2>Tecnologia não é uma linha reta. É uma história feita de gente.</h2>
          <p>
            A new tech olha para o passado para entender como chegamos aqui — sem nostalgia vazia,
            sem jargão e sem separar cultura de inovação.
          </p>
          <a className="text-link dark-link" href="#contato">Conheça a nossa proposta <span>→</span></a>
        </div>
        <div className="manifesto-stats">
          <div><strong>14</strong><span>páginas</span></div>
          <div><strong>06</strong><span>temas</span></div>
          <div><strong>100%</strong><span>independente</span></div>
        </div>
      </section>

      <section className="buy-section" id="comprar">
        <div className="buy-card">
          <div>
            <p>EDIÇÃO Nº 01 · PRIMEIRA IMPRESSÃO</p>
            <h2>Tenha a primeira edição na sua mesa.</h2>
          </div>
          <div className="buy-action">
            <strong>R$ 35,00</strong>
            <button type="button" onClick={() => alert('Em breve: compra da edição nº 01.')}>Comprar agora <Arrow /></button>
            <small>Frete calculado no checkout</small>
          </div>
        </div>
      </section>

      <footer id="contato">
        <div className="footer-brand">
          <a className="brand footer-logo" href="#top" aria-label="new tech, início">
            <img className="brand-logo" src="/Logo.png" alt="new tech" />
          </a>
          <p>Uma revista independente sobre tecnologia, design e cultura digital.</p>
        </div>

        <form className="newsletter" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="email">Receba novidades</label>
          <div>
            <input id="email" type="email" placeholder="Seu melhor e-mail" required />
            <button type="submit" aria-label="Assinar newsletter"><Arrow /></button>
          </div>
        </form>

        <div className="footer-links">
          <p>CONTATO</p>
          <a href="mailto:oi@newtech.revista">revistanewtech@gmail.com.br</a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 new tech Desenvolvido por Anny Caroline</span>
          <span>São Paulo · Brasil</span>
        </div>
      </footer>
    </main>
  )
}

export default App
