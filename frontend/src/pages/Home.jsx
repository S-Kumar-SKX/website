import { Link } from "react-router-dom";
import useNotices from "../hooks/useNotices";
import { formatDate } from "../utils/formatDate";

function Home() {
  const { notices, loading, error } = useNotices();
  const latestNotices = notices.slice(0, 3);

  return (
    <div className="page-shell home-page">
      <section className="hero-panel hero-panel-home">
        <div className="hero-copy">
          <p className="eyebrow">Redstone Public School</p>
          <h1>Redstone Public School</h1>
          <p className="hero-address">123 Scholar Avenue, Knowledge City, State 000000</p>
          <p>
            A bold, future-facing school campus built around academic seriousness,
            student confidence, and a culture that values effort every day.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/admissions">
              Begin Admission Journey
            </Link>
            <Link className="button button-secondary" to="/about">
              Explore Campus Story
            </Link>
          </div>
        </div>
        <div className="hero-card hero-highlight-card">
          <p className="hero-card-label">Why Families Choose Us</p>
          <h2>Built to feel focused, modern, and welcoming.</h2>
          <p>
            Replace this summary later with your real school achievements, board
            affiliation, results, and co-curricular strengths.
          </p>
          <ul className="hero-points">
            <li>Strong academics with visible classroom discipline</li>
            <li>Co-curricular programs that build confidence</li>
            <li>Supportive communication with parents and guardians</li>
          </ul>
        </div>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>25+</span>
          <p>Years of steady academic tradition</p>
        </article>
        <article className="stat-card">
          <span>40+</span>
          <p>Teachers and learning mentors</p>
        </article>
        <article className="stat-card">
          <span>12</span>
          <p>Grades supported across the school</p>
        </article>
        <article className="stat-card">
          <span>100%</span>
          <p>Commitment to student care and growth</p>
        </article>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">School Highlights</p>
          <h2>Designed for high standards and everyday student progress.</h2>
        </div>
        <div className="card-grid">
          <article className="feature-card">
            <h2>Academic Rigor</h2>
            <p>
              Clear teaching, regular assessment, and focused classroom expectations
              help students build strong habits over time.
            </p>
          </article>
          <article className="feature-card">
            <h2>Holistic Development</h2>
            <p>
              Clubs, assemblies, competitions, and student leadership opportunities
              keep school life active beyond textbooks.
            </p>
          </article>
          <article className="feature-card">
            <h2>Parent Partnership</h2>
            <p>
              Transparent communication and timely updates make the school-home
              connection stronger and more dependable.
            </p>
          </article>
        </div>
      </section>

      <section className="split-section">
        <article className="info-panel dark-panel">
          <p className="eyebrow">Vision</p>
          <h2>To shape capable learners with integrity, ambition, and discipline.</h2>
          <p>
            This area can later hold the school vision, principal message, or a concise
            institutional statement for parents and visitors.
          </p>
        </article>
        <article className="info-panel accent-panel">
          <p className="eyebrow">Campus Snapshot</p>
          <h2>Modern classrooms, safe spaces, and a culture of consistent effort.</h2>
          <p>
            Use this section later for your real facilities, labs, library, transport,
            sports, and campus safety information.
          </p>
        </article>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Quick Access</p>
          <h2>Navigate the school in a few clear steps.</h2>
        </div>
        <div className="card-grid">
          <article className="feature-card">
            <h2>About the School</h2>
            <p>Institution overview, values, leadership, and identity.</p>
            <Link className="inline-link" to="/about">
              Read more
            </Link>
          </article>
          <article className="feature-card">
            <h2>Academics</h2>
            <p>Programs, teaching style, stages of learning, and support.</p>
            <Link className="inline-link" to="/academics">
              View academics
            </Link>
          </article>
          <article className="feature-card">
            <h2>Admissions</h2>
            <p>Application steps, requirements, and guidance for families.</p>
            <Link className="inline-link" to="/admissions">
              See admission steps
            </Link>
          </article>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading notices-heading">
          <div>
            <p className="eyebrow">Latest Notices</p>
            <h2>Recent updates from the school office.</h2>
          </div>
          <Link className="inline-link" to="/notices">
            View all notices
          </Link>
        </div>
        {loading ? <p className="status-text">Loading the latest notices...</p> : null}
        {error ? <p className="status-text error-text">{error}</p> : null}
        {!loading && !error && latestNotices.length === 0 ? (
          <p className="status-text">No notices have been published yet.</p>
        ) : null}
        {!loading && !error && latestNotices.length > 0 ? (
          <div className="notice-grid">
            {latestNotices.map((notice) => (
              <article className="notice-card" key={notice.id}>
                <p className="notice-date">{formatDate(notice.created_at)}</p>
                <h3>{notice.title}</h3>
                <p>{notice.content}</p>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default Home;
