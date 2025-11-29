const posts = [
  {
    title: "What Video Annotation Taught Me About ML",
    date: "2025-01-10",
    tags: ["annotation", "datasets", "quality"],
    summary:
      "Why clear guidelines and consistent labels are as important as the model architecture.",
  },
  {
    title: "Explaining CNNs Without Equations",
    date: "2024-12-02",
    tags: ["cnn", "learning", "vision"],
    summary:
      "How I describe convolutions, filters, and feature maps when introducing others to computer vision.",
  },
  {
    title: "From Frontend to ML Data Work",
    date: "2024-10-15",
    tags: ["career", "frontend", "ml"],
    summary:
      "How building interfaces made it easier to collaborate with ML teams and understand real-world constraints.",
  },
];

export default function BlogPage() {
  return (
    <div className="page-shell">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <div className="page-kicker">learning log</div>
            <h2 className="page-title">notes from the journey.</h2>
          </div>
          <p className="page-subtitle">
            Short reflections on datasets, ML, and what I&apos;ve learned from
            working between data and people.
          </p>
        </div>

        <section className="section">
          <div className="section-title">recent posts</div>
          <div className="blog-list">
            {posts.map((post) => (
              <article key={post.title} className="blog-item">
                <div className="blog-title">{post.title}</div>
                <div className="blog-meta">
                  {post.date} · {post.tags.join(" · ")}
                </div>
                <div className="blog-body">{post.summary}</div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
