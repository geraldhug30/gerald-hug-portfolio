import Link from "next/link";

export const metadata = {
  title: "About",
  description: "Learn more about Gerald Hero C. Hug and his professional background.",
};

const values = [
  {
    title: "Service with care",
    text: "My customer service roles have involved listening to inquiries, providing information, and helping customers with professionalism and patience.",
  },
  {
    title: "Attention to quality",
    text: "My quality control experience involved reviewing products, processes, and social media advertisements while following quality and safety expectations.",
  },
  {
    title: "Growth through learning",
    text: "I continue to develop my skills and stay curious about technology, basic web development, design tools, and video editing.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-container inner-page">
      <section className="page-intro">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h1 className="page-title display-font">A career shaped by people, quality, and learning.</h1>
        <p className="page-lead">
          I’m Gerald Hero C. Hug, based in Angeles City. I’m a motivated professional who values learning, teamwork, and doing work with care and attention to detail.
        </p>
      </section>

      <section className="about-profile-grid">
        <div className="about-photo-frame">
          <img src="/images/gerald-hero.webp" alt="Gerald Hero C. Hug" width="520" height="640" />
          <span className="photo-caption">Gerald Hero C. Hug · Professional profile</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">MY PROFESSIONAL STORY</p>
          <h2 className="section-title display-font">Positive attitude. Strong work ethic. A desire to grow.</h2>
          <p>
            My work experience has given me exposure to customer service, quality control, and team leadership. I have supported customers through calls and other communication channels, reviewed content and processes for quality, and helped guide team members in their responsibilities.
          </p>
          <p>
            Alongside my professional experience, I have an educational background in Computer Science and Computer Hardware Servicing NC II. I’m interested in developing my technical abilities, including basic web development programming, and learning more about the tools shaping today’s digital world.
          </p>
          <p>
            I approach new opportunities with a willingness to learn, contribute to a team, and keep improving both personally and professionally.
          </p>
          <Link href="/resume" className="text-link">
            Read my full resume <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WORKING PRINCIPLES</p>
            <h2 className="section-title display-font">What guides the way I work.</h2>
          </div>
        </div>
        <div className="value-grid">
          {values.map((value, index) => (
            <article className="value-card" key={value.title}>
              <span className="card-number">0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-facts">
        <div>
          <span className="fact-label">LOCATION</span>
          <strong>Angeles City, Philippines</strong>
        </div>
        <div>
          <span className="fact-label">EDUCATION</span>
          <strong>Computer Science · Computer Hardware Servicing NC II</strong>
        </div>
        <div>
          <span className="fact-label">AREAS OF EXPERIENCE</span>
          <strong>Customer Service · Quality Control · Team Leadership</strong>
        </div>
      </section>
    </div>
  );
}
