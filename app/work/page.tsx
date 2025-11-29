export default function WorkPage() {
  return (
    <div className="page-shell">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <div className="page-kicker">experience</div>
            <h2 className="page-title">where i&apos;ve contributed.</h2>
          </div>
          <p className="page-subtitle">
            A mix of ML data operations, freelance annotation work, and frontend
            development for learning platforms.
          </p>
        </div>

        <section className="section">
          <div className="section-title">timeline</div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="card">
                <div className="card-label">2024 – present</div>
                <div className="card-title">
                  Machine Learning Data Associate · Amazon
                </div>
                <div className="card-meta">Sep 2024 – Present · India</div>
                <ul className="card-bullets">
                  <li>
                    Working on ML data tasks and annotation workflows for internal
                    AI projects.
                  </li>
                  <li>
                    Following strict quality guidelines while keeping throughput
                    healthy.
                  </li>
                </ul>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="card">
                <div className="card-label">2025 – present</div>
                <div className="card-title">
                  Freelance Video Annotation Specialist · Innodata
                </div>
                <div className="card-meta">2025 – Present</div>
                <ul className="card-bullets">
                  <li>
                    Supporting computer vision datasets with detailed video
                    annotations.
                  </li>
                  <li>
                    Balancing speed, accuracy, and changing project instructions.
                  </li>
                </ul>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="card">
                <div className="card-label">2023</div>
                <div className="card-title">
                  Front End Developer Intern · Innovaskill Technologies
                </div>
                <div className="card-meta">Aug 2023 – Nov 2023</div>
                <ul className="card-bullets">
                  <li>Built UI components for educational web applications.</li>
                  <li>Improved layouts and navigation with mentor feedback.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-title">education &amp; certifications</div>
          <div className="card-grid">
            <div className="card">
              <div className="card-label">education</div>
              <div className="card-title">
                B.E. Computer Science and Engineering
              </div>
              <div className="card-meta">Dr. T. Thimmaiah Institute of Technology · VTU</div>
            </div>
            <div className="card">
              <div className="card-label">certifications</div>
              <div className="card-body">
                AWS AI/ML Virtual Internship · IBM Data Analysis Certification ·
                Cisco CCNAv7 · Power BI Workshop · Full Stack Development Certification
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
