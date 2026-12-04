import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Contact Gerald Hero C. Hug by email or phone.",
};

export default function ContactPage() {
  return (
    <div className="page-container inner-page">
      <section className="page-intro contact-intro">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1 className="page-title display-font">Let’s start a conversation.</h1>
        <p className="page-lead">
          Have a question, an opportunity, or just want to connect? Send a message using the details below or the contact form.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-details-panel">
          <p className="eyebrow">CONTACT DETAILS</p>
          <h2 className="section-title display-font">I’d be happy to hear from you.</h2>

          <div className="contact-detail">
            <span className="detail-label">EMAIL</span>
            <a href="mailto:geraldhug92@gmail.com">geraldhug92@gmail.com</a>
          </div>
          <div className="contact-detail">
            <span className="detail-label">PHONE</span>
            <a href="tel:+639205679254">0920 567 9254</a>
          </div>
          <div className="contact-detail">
            <span className="detail-label">LOCATION</span>
            <p>547 R.A. Canlas St., Springside, Pandan, Angeles City</p>
          </div>
          <div className="contact-note">
            <span className="status-dot" />
            <p>Based in Angeles City, Philippines.</p>
          </div>
        </div>

        <div className="contact-form-panel">
          <p className="eyebrow">SEND A MESSAGE</p>
          <h2 className="form-title display-font">Write a note.</h2>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
