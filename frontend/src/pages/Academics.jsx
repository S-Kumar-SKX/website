import PageIntro from "../components/shared/PageIntro";

function Academics() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Academics"
        title="Academic pathways designed for steady, meaningful progress."
        description="This page now gives you a full static layout for curriculum stages, learning approach, and student support."
      />
      <section className="card-grid">
        <article className="feature-card">
          <h2>Primary School</h2>
          <p>
            Foundational literacy, numeracy, communication, and confidence-building
            through structured classroom support.
          </p>
        </article>
        <article className="feature-card">
          <h2>Middle School</h2>
          <p>
            Expanded subjects, analytical thinking, and better study routines prepare
            students for deeper academic work.
          </p>
        </article>
        <article className="feature-card">
          <h2>Senior School</h2>
          <p>
            Focused subject pathways, mentoring, and exam readiness support students as
            they prepare for higher education.
          </p>
        </article>
      </section>
      <section className="split-section">
        <article className="info-panel dark-panel">
          <p className="eyebrow">Learning Approach</p>
          <h2>Clarity in teaching, consistency in practice, confidence in outcomes.</h2>
          <p>
            Later, replace this with your real board, curriculum framework, labs,
            library, digital tools, and remedial learning support.
          </p>
        </article>
        <article className="info-panel">
          <p className="eyebrow">Assessment</p>
          <h2>Regular feedback and visible progress tracking.</h2>
          <p>
            This section is ready for your actual assessment system, term structure,
            report card process, and academic review approach.
          </p>
        </article>
      </section>
    </div>
  );
}

export default Academics;
