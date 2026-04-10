import PageIntro from "../components/shared/PageIntro";

function Admissions() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Admissions"
        title="Admissions made clear and parent-friendly."
        description="This static page gives you a straightforward structure for inquiry, application flow, and required documents."
      />
      <section className="card-grid">
        <article className="feature-card">
          <h2>1. School Inquiry</h2>
          <p>
            Parents can begin with a campus inquiry, phone call, or school visit to
            understand seat availability and basic eligibility.
          </p>
        </article>
        <article className="feature-card">
          <h2>2. Application Form</h2>
          <p>
            Complete the admission form with student details, guardian information, and
            prior academic records where applicable.
          </p>
        </article>
        <article className="feature-card">
          <h2>3. Review Process</h2>
          <p>
            Submitted forms and documents are reviewed, followed by an interaction or
            age-appropriate assessment if required.
          </p>
        </article>
      </section>
      <section className="split-section">
        <article className="info-panel accent-panel">
          <p className="eyebrow">Documents</p>
          <h2>Keep a simple checklist ready.</h2>
          <p>
            Birth certificate, transfer certificate, previous report cards, photographs,
            identity proof, and address proof can be listed here.
          </p>
        </article>
        <article className="info-panel">
          <p className="eyebrow">Admission Window</p>
          <h2>Replace this with the real dates and fee policy.</h2>
          <p>
            Add your current session timeline, office contact, fee notes, and transport
            information in the next content revision.
          </p>
        </article>
      </section>
    </div>
  );
}

export default Admissions;
