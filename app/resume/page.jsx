import Link from "next/link";

export const metadata = {
  title: "Resume",
  description: "Work experience, education, and skills of Gerald Hero C. Hug.",
};

const experience = [
  {
    company: "Tata Consultancy Services",
    role: "Call Center Customer Service Representative",
    dates: "April 28, 2025 – Present",
    bullets: [
      "Handle high-volume inbound calls, chats, or email inquiries from current and prospective subscribers with professionalism and patience.",
      "Adhere to company compliance guidelines, data privacy regulations, and quality assurance standards on every interaction.",
      "Present promotional offers, bundle discounts, and value-added services in a clear, persuasive manner.",
    ],
  },
  {
    company: "Majorel Inc.",
    role: "Quality Control Analyst",
    dates: "July 8, 2018 – April 18, 2025",
    bullets: [
      "Helped ensure the quality and safety of company goods by conducting tests, identifying defects, and reporting errors.",
      "Audited products and processes to identify areas for improvement before goods reached consumers.",
      "Reviewed social media advertisements and performed quality control for a technology client.",
    ],
  },
  {
    company: "Iqor Philippines, Inc.",
    role: "Call Center Customer Service Representative",
    dates: "August 17, 2017 – March 31, 2018",
    bullets: [
      "Maintained a high-volume workload in a fast-paced environment, assisting an average of 550 clients in a given week.",
      "Consistently met performance benchmarks in speed, accuracy, and average handle time (AHT).",
      "Supported customers by providing information, answering questions, and resolving issues.",
      "Promoted company services to customers over the telephone.",
    ],
  },
  {
    company: "247 Business Services Inc.",
    role: "Team Leader / Team Manager",
    dates: "April 2015 – 2016",
    bullets: [
      "Mentored and guided employees, ensuring they were trained in product knowledge and able to perform assigned duties.",
      "Established team goals and tracked progress.",
      "Prepared and managed work schedules to ensure sufficient coverage.",
    ],
  },
];

const skills = [
  "Office Suite software",
  "Data entry",
  "Organizational and time management skills",
  "Basic web development programming",
  "Knowledge of Canva and Adobe Photoshop",
  "Problem solving",
  "Customer service",
  "Attention to detail",
  "Moderate English communication skills, both verbal and written",
  "Keeping up with new technology, including AI",
  "Video editing skills",
];

export default function ResumePage() {
  return (
    <div className="page-container inner-page">
      <section className="resume-top page-intro">
        <div>
          <p className="eyebrow">CAREER OVERVIEW</p>
          <h1 className="page-title display-font">Professional resume.</h1>
          <p className="page-lead">
            A summary of my professional experience, education, and skills.
          </p>
        </div>
        <a className="button button-primary" href="/documents/gerald-hug-resume.pdf" download>
          Download PDF <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="resume-summary resume-block">
        <div className="resume-label">
          <p className="eyebrow">01 / SUMMARY</p>
        </div>
        <div className="resume-content">
          <p>
            Motivated and eager to develop new skills and gain valuable experience in a dynamic work environment. Committed to learning quickly, contributing positively to team efforts, and providing excellent service. With a strong work ethic, a positive attitude, and a desire for personal and professional growth, I aim to support organizational goals while building a successful career.
          </p>
          <div className="resume-contact-line">
            <span>0920 567 9254</span>
            <span>geraldhug92@gmail.com</span>
            <span>Angeles City</span>
          </div>
        </div>
      </section>

      <section className="resume-block">
        <div className="resume-label">
          <p className="eyebrow">02 / EXPERIENCE</p>
        </div>
        <div className="resume-content timeline-list">
          {experience.map((job) => (
            <article className="timeline-item" key={job.company}>
              <div className="job-heading">
                <div>
                  <h2>{job.company}</h2>
                  <p className="job-role">{job.role}</p>
                </div>
                <span className="job-date">{job.dates}</span>
              </div>
              <ul className="resume-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-block">
        <div className="resume-label">
          <p className="eyebrow">03 / EDUCATION</p>
        </div>
        <div className="resume-content education-list">
          <article className="education-item">
            <div className="job-heading">
              <div>
                <h2>Computer Hardware Servicing NC II</h2>
                <p className="job-role">AMA Computer Learning Center</p>
              </div>
              <span className="job-date">Graduated: May 2012</span>
            </div>
            <p>
              A program that teaches students how to install, configure, and maintain computer systems and networks. It develops skills in diagnosing and troubleshooting computer systems, as well as performing computer operations.
            </p>
          </article>
          <article className="education-item">
            <div className="job-heading">
              <div>
                <h2>Computer Science</h2>
                <p className="job-role">Asian Institute of Computer Studies</p>
              </div>
              <span className="job-date">2010 – 2012</span>
            </div>
            <p>
              Program includes the study of computing concepts and theories, algorithmic foundations, and new developments in computing. It prepares students to design and create algorithmically complex software and develop effective algorithms for solving computing problems.
            </p>
          </article>
        </div>
      </section>

      <section className="resume-block skills-block">
        <div className="resume-label">
          <p className="eyebrow">04 / KEY SKILLS</p>
        </div>
        <div className="resume-content">
          <div className="skill-cloud">
            {skills.map((skill) => (
              <span className="skill-chip" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-bottom-cta">
        <div>
          <p className="eyebrow">HAVE A QUESTION?</p>
          <h2 className="section-title display-font">I’d be glad to hear from you.</h2>
        </div>
        <Link href="/contact" className="button button-outline">
          Contact me <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
