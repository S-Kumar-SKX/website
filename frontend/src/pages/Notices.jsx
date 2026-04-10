import useNotices from "../hooks/useNotices";
import PageIntro from "../components/shared/PageIntro";
import { formatDate } from "../utils/formatDate";

function Notices() {
  const { notices, loading, error } = useNotices();

  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Notices"
        title="School updates and announcements."
        description="Live announcements are now pulled from the backend notices API."
      />
      <section className="section-block">
        {loading ? <p className="status-text">Loading notices...</p> : null}
        {error ? <p className="status-text error-text">{error}</p> : null}
        {!loading && !error && notices.length === 0 ? (
          <p className="status-text">No notices are available yet.</p>
        ) : null}
        {!loading && !error && notices.length > 0 ? (
          <div className="notice-list">
            {notices.map((notice) => (
              <article className="notice-card notice-card-full" key={notice.id}>
                <div className="notice-meta">
                  <p className="notice-date">{formatDate(notice.created_at)}</p>
                  <span className="notice-badge">School Notice</span>
                </div>
                <h2>{notice.title}</h2>
                <p>{notice.content}</p>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default Notices;
