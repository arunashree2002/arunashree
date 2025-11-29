export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <div className="page-kicker">projects</div>
            <h2 className="page-title">systems &amp; experiments.</h2>
          </div>
          <p className="page-subtitle">
            Work that connects ML concepts, data workflows, and real interfaces — plus
            the projects mentioned in my experience.
          </p>
        </div>

        <section className="section">
          <div className="section-title">featured</div>
          <div className="card-grid">
            <div className="card">
              <div className="card-label">ml + iot</div>
              <div className="card-title">
                Robotic Electrical Lamp System – CNN-based Smart Automation
              </div>
              <div className="card-body">
                A CNN-powered system that controls lighting based on presence and
                ambient conditions.
              </div>
              <ul className="card-bullets">
                <li>Model predicts presence to switch lights on/off.</li>
                <li>Used sensors and microcontroller-level integration.</li>
              </ul>
              <div className="link-row">
                <a
                  href="https://github.com/arunashree2002"
                  className="pill-link"
                  target="_blank"
                >
                  view related code on github
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-label">full stack</div>
              <div className="card-title">
                School Management System – Web Application
              </div>
              <div className="card-body">
                A full stack app for handling student and school records, designed as
                an academic project.
              </div>
              <ul className="card-bullets">
                <li>UI in HTML, CSS, JavaScript.</li>
                <li>SQL database for storing records.</li>
              </ul>
              <div className="link-row">
                <a
                  href="https://github.com/arunashree2002"
                  className="pill-link"
                  target="_blank"
                >
                  view related code on github
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-title">experience-linked projects</div>
          <div className="card-grid">
            <div className="card">
              <div className="card-label">annotation</div>
              <div className="card-title">
                High-Volume Video Annotation Pipelines
              </div>
              <div className="card-body">
                Project-style work turning long-form video into structured datasets
                for detection and tracking.
              </div>
              <ul className="card-bullets">
                <li>Maintained consistency across large frame ranges.</li>
                <li>Escalated ambiguous scenarios for better rules.</li>
              </ul>
            </div>

            <div className="card">
              <div className="card-label">frontend</div>
              <div className="card-title">
                Learning Platform Interfaces – Innovaskill
              </div>
              <div className="card-body">
                UI enhancements and pages for educational web platforms, used in my
                frontend internship.
              </div>
              <ul className="card-bullets">
                <li>Improved layouts and responsive behavior.</li>
                <li>Helped create smoother learner journeys.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
