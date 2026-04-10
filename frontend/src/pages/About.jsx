import PageIntro from "../components/shared/PageIntro";

function About() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="About"
        title="A school culture built on discipline, ambition, and care."
        description="This static page gives your school a solid public-facing structure for identity, leadership, values, and campus overview."
      />
      <section className="card-grid">
        <article className="feature-card">
          <h2>Who We Are</h2>
          <p>
            Redstone Public School is presented as a learning community where strong
            academics, student character, and supportive teaching work together.
          </p>
        </article>
        <article className="feature-card">
          <h2>Mission</h2>
          <p>
            To provide a disciplined and future-ready education that helps students grow
            intellectually, socially, and ethically.
          </p>
        </article>
        <article className="feature-card">
          <h2>Values</h2>
          <p>
            Respect, consistency, curiosity, responsibility, and integrity shape the
            school’s academic and community culture.
          </p>
        </article>
      </section>
      <section className="split-section">
        <article className="info-panel">
          <p className="eyebrow">Leadership Note</p>
          <h2>Every student should be known, challenged, and encouraged.</h2>
          <p>
            Replace this with the real principal’s message or chairman’s note when you
            are ready to add school-specific leadership content.
          </p>
        </article>
        <article className="info-panel accent-panel">
          <p className="eyebrow">Campus Overview</p>
          <h2>123 Scholar Avenue, Knowledge City</h2>
          <p>
            Add your actual campus facilities, safety approach, infrastructure, and
            transport details here later.
          </p>
        </article>
      </section>
    </div>
  );
}

export default About;
