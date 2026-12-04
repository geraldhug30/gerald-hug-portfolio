import Link from "next/link";
import HeroCarousel from "../components/HeroCarousel";

const highlights = [
  {
    number: "01",
    title: "Customer service",
    text: "Experience supporting customers, answering questions, and helping resolve concerns in fast-paced environments.",
  },
  {
    number: "02",
    title: "Quality & process",
    text: "Experience reviewing content and processes, following standards, and identifying opportunities for improvement.",
  },
  {
    number: "03",
    title: "Digital skills",
    text: "A growing foundation in web development, office software, Canva, Adobe Photoshop, and video editing.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero page-container">
        <div className="hero-main">
          <p className="eyebrow"><span className="eyebrow-line" /> HELLO, THANK YOU FOR VISITING</p>
          <h1 className="hero-title display-font">
            Experience with purpose. <em>Curiosity for what’s next.</em>
          </h1>
          <p className="hero-description">
            I’m Gerald Hero C. Hug. My professional background includes customer service, quality control, and team leadership. I’m also interested in technology and continuing to build my web development skills.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/resume">
              Explore my resume <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/contact">
              Get in touch <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <aside className="hero-side-card">
          <div className="side-card-mark">GH<span>.</span></div>
          <p className="eyebrow">A PROFESSIONAL SNAPSHOT</p>
          <h2>People-focused. Detail-minded. Learning-driven.</h2>
          <p>
            A background spanning customer support, quality review, and team guidance — with an ongoing interest in digital skills.
          </p>
          <div className="side-card-bottom">
            <span>Based in</span>
            <strong>Angeles City, Philippines</strong>
          </div>
        </aside>
      </section>

      <div className="page-container">
        <HeroCarousel />
      </div>

      <section className="highlights-section page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT I BRING</p>
            <h2 className="section-title display-font">A foundation built through experience.</h2>
          </div>
          <Link href="/about" className="text-link">
            More about me <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="highlight-grid">
          {highlights.map((item) => (
            <article className="highlight-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-strip">
        <div className="page-container strip-inner">
          <div>
            <p className="eyebrow">PROFESSIONAL JOURNEY</p>
            <h2 className="section-title display-font">A little about where I’ve worked.</h2>
          </div>
          <div className="company-list" aria-label="Previous and current employers">
            <span>Tata Consultancy Services</span>
            <span>Majorel Inc.</span>
            <span>Iqor Philippines, Inc.</span>
            <span>247 Business Services Inc.</span>
          </div>
          <Link href="/resume" className="button button-outline">
            View experience <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="closing-cta page-container">
        <div>
          <p className="eyebrow">LET’S CONNECT</p>
          <h2 className="section-title display-font">Have a question or an opportunity in mind?</h2>
        </div>
        <Link className="button button-primary" href="/contact">
          Contact me <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  );
}
