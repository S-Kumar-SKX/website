import useContactForm from "../hooks/useContactForm";
import PageIntro from "../components/shared/PageIntro";

function Contact() {
  const {
    values,
    errors,
    submitting,
    submitError,
    submitSuccess,
    handleChange,
    handleSubmit,
  } = useContactForm();

  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Contact"
        title="Reach the school office."
        description="The contact form is now connected to the backend and will send messages directly to the school API."
      />
      <section className="split-section">
        <article className="info-panel dark-panel">
          <p className="eyebrow">Visit</p>
          <h2>123 Scholar Avenue, Knowledge City, State 000000</h2>
          <p>
            Replace this dummy location with the exact address, nearby landmark, and
            office directions.
          </p>
        </article>
        <article className="info-panel">
          <p className="eyebrow">Office Details</p>
          <h2>+91 98765 43210</h2>
          <p>info@redstonepublicschool.edu</p>
          <p>Monday to Saturday, 8:00 AM to 4:00 PM</p>
        </article>
      </section>
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Send a Message</p>
          <h2>Contact the school office directly.</h2>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Name</span>
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={values.name}
              onChange={handleChange}
            />
            {errors.name ? <small className="field-error">{errors.name}</small> : null}
          </label>
          <label className="form-field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={values.email}
              onChange={handleChange}
            />
            {errors.email ? <small className="field-error">{errors.email}</small> : null}
          </label>
          <label className="form-field form-field-full">
            <span>Message</span>
            <textarea
              name="message"
              rows="6"
              placeholder="Write your message to the school office"
              value={values.message}
              onChange={handleChange}
            />
            {errors.message ? <small className="field-error">{errors.message}</small> : null}
          </label>
          {submitError ? <p className="status-text error-text">{submitError}</p> : null}
          {submitSuccess ? <p className="status-text success-text">{submitSuccess}</p> : null}
          <button className="button button-primary" type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Submit Message"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
