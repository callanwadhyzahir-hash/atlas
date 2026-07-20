import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Eye,
  Globe2,
  LockKeyhole,
  Orbit,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const principles: [string, string, LucideIcon][] = [
  ["Human First", "La persona siempre toma la decisión final.", BrainCircuit],
  ["Privacy by Design", "La privacidad es un principio fundamental.", LockKeyhole],
  ["Continuous Learning", "La inteligencia evoluciona junto con cada usuario.", Orbit],
  ["Long-term Thinking", "Las decisiones deben beneficiar el crecimiento a largo plazo.", Globe2],
  ["Intelligence Amplification", "Toda función debe aumentar las capacidades del usuario.", Sparkles],
];

const products: [string, string, LucideIcon][] = [
  ["ATLAS Core", "Motor principal de inteligencia.", BrainCircuit],
  ["ATLAS Vision", "Comprensión visual y análisis del entorno.", Eye],
  ["ATLAS Workspace", "Espacio de trabajo inteligente integrado.", Workflow],
  ["ATLAS OS", "Un sistema operativo diseñado alrededor de inteligencia artificial.", Orbit],
];

const roadmap = [
  ["2026", "Nacimiento del proyecto."],
  ["2027", "Primer prototipo funcional."],
  ["2028", "Primer lanzamiento público."],
  ["2029", "Expansión internacional."],
  ["2030+", "Construir una red global de inteligencia aumentada."],
];

export default function Home() {
  return (
    <main>
      <nav className="site-nav">
        <a href="#inicio" className="brand" aria-label="ATLAS, inicio">
          <span className="brand-mark">A</span>
          <span>ATLAS</span>
        </a>
        <div className="nav-links">
          <a href="#vision">Visión</a>
          <a href="#principios">Principios</a>
          <a href="#futuro">Futuro</a>
        </div>
        <a href="#comienzo" className="nav-cta">El comienzo <ArrowUpRight size={15} /></a>
      </nav>

      <section id="inicio" className="hero shell">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <p className="eyebrow"><span /> Intelligence, amplified</p>
        <h1>El futuro no es crear máquinas más inteligentes.</h1>
        <p className="hero-statement">Es ampliar lo que las personas son capaces de imaginar, comprender y construir.</p>
        <p className="hero-copy">ATLAS nace para potenciar la inteligencia humana. No para reemplazarla.</p>
        <a href="#atlas" className="primary-link">Conocer ATLAS <ArrowDown size={17} /></a>
        <div className="hero-index"><span>01</span><span>Una nueva relación entre humanidad e inteligencia artificial</span></div>
      </section>

      <section id="atlas" className="statement-section shell">
        <p className="section-kicker">01 — Qué es ATLAS</p>
        <div className="split-heading">
          <h2>Una extensión de la mente humana.</h2>
          <div><p>ATLAS será una inteligencia artificial diseñada para convertirse en un compañero cognitivo permanente.</p><p>No es un asistente virtual. No es un chatbot. No es una herramienta.</p></div>
        </div>
        <div className="quote-panel"><span className="quote-line" /><p>Una inteligencia que comprende cómo pensás, recuerda tu contexto y te acompaña a desarrollar todo tu potencial intelectual.</p><span className="atlas-dot" /></div>
      </section>

      <section id="vision" className="vision-section">
        <div className="shell"><p className="section-kicker">02 — Nuestra visión</p><div className="vision-layout"><h2>La inteligencia será el recurso más importante del siglo XXI.</h2><p>Así como Internet democratizó la información, ATLAS busca democratizar el acceso a una inteligencia de nivel extraordinario. Que cualquier persona pueda pensar con más claridad, analizar con más profundidad y crear más allá de sus límites actuales.</p></div></div>
      </section>

      <section className="mission-section shell">
        <p className="section-kicker">03 — Nuestra misión</p>
        <div className="mission-grid"><div><span className="mission-number">∞</span><h2>Construir inteligencia que haga crecer a las personas.</h2></div><div className="mission-copy"><p>No reemplazar profesionales. No eliminar el trabajo humano.</p><p>Convertir a cada persona en una mejor versión de sí misma: con mejor criterio, nuevas ideas y mayor capacidad para resolver problemas complejos.</p></div></div>
      </section>

      <section id="principios" className="principles-section shell">
        <p className="section-kicker">04 — Principios</p><h2>La tecnología debe estar al servicio del potencial humano.</h2>
        <div className="principles-grid">{principles.map(([title, text, Icon], index) => <article className="principle-card" key={title}><span className="card-index">0{index + 1}</span><Icon size={22} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section id="futuro" className="future-section">
        <div className="shell future-layout"><div><p className="section-kicker">05 — El futuro que imaginamos</p><h2>Un compañero cognitivo para cada persona.</h2></div><div className="future-list"><p>Que aprenda con vos.</p><p>Que recuerde el contexto.</p><p>Que comprenda tus objetivos.</p><p>Que ayude a pensar mejor.</p><p>Que impulse nuevas ideas.</p><p>Que permita tomar mejores decisiones.</p></div></div>
      </section>

      <section className="products-section shell"><p className="section-kicker">06 — Productos futuros</p><div className="products-header"><h2>La inteligencia, presente en cada capa de tu vida.</h2><span>Próximamente</span></div><div className="products-grid">{products.map(([title, text, Icon]) => <article className="product-card" key={title}><Icon size={25} strokeWidth={1.35} /><span className="soon">Próximamente</span><h3>{title}</h3><p>{text}</p><ArrowUpRight size={18} /></article>)}</div></section>

      <section className="roadmap-section shell"><p className="section-kicker">07 — Roadmap</p><h2>Esto recién comienza.</h2><div className="roadmap">{roadmap.map(([year, text], index) => <div className="roadmap-item" key={year}><span className="roadmap-node" /><strong>{year}</strong><p>{text}</p><span className="roadmap-index">0{index + 1}</span></div>)}</div></section>

      <section id="comienzo" className="final-section shell"><p className="section-kicker">08 — El comienzo</p><h2>La próxima etapa de la humanidad no empieza con una máquina.</h2><p>Empieza con una persona que decide expandir lo que puede llegar a ser.</p><a href="mailto:hola@atlas.ai" className="primary-link">Ser parte del comienzo <ArrowUpRight size={17} /></a></section>

      <footer className="footer shell"><a href="#inicio" className="brand"><span className="brand-mark">A</span><span>ATLAS</span></a><p>© 2026 ATLAS. Inteligencia humana, amplificada.</p><span>Buenos Aires · Global</span></footer>
    </main>
  );
}
