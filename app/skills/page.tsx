export default function SkillsPage() {
  return (
    <div className="page-shell">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <div className="page-kicker">skills</div>
            <h2 className="page-title">how i work with data &amp; models.</h2>
          </div>
          <p className="page-subtitle">
            I combine ML foundations, annotation discipline, and communication skills
            to keep data pipelines accurate and easy to collaborate on.
          </p>
        </div>

        <section className="section">
          <div className="section-title">machine learning &amp; data</div>
          <div className="card-grid">
            <div className="card">
              <div className="card-label">foundations</div>
              <div className="card-title">Supervised ML · CNN basics</div>
              <div className="card-body">
                Understanding of key ML ideas like training vs. validation, basic
                CNN concepts for vision, and how label quality affects models.
              </div>
              <ul className="card-bullets">
                <li>Awareness of core metrics (accuracy, precision, recall)</li>
                <li>Comfortable discussing how noisy labels hurt performance</li>
              </ul>
            </div>

            <div className="card">
              <div className="card-label">data tools</div>
              <div className="card-title">Python · NumPy · Pandas · Excel</div>
              <div className="card-body">
                Using Python and spreadsheets for organizing tasks, checking
                patterns, and supporting ML engineers with clean CSVs.
              </div>
              <ul className="card-bullets">
                <li>Excel trackers for annotation progress &amp; QA</li>
                <li>Basic data cleaning and analysis in Python</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-title">annotation &amp; quality</div>
          <div className="card-grid">
            <div className="card">
              <div className="card-label">video &amp; image work</div>
              <div className="card-title">Bounding boxes · object labels</div>
              <div className="card-body">
                Frame-by-frame annotations for object detection and tracking,
                following detailed guidelines.
              </div>
              <ul className="card-bullets">
                <li>Precise bounding box placement</li>
                <li>Handling occlusions and hard examples</li>
                <li>Flagging unclear frames for review</li>
              </ul>
            </div>

            <div className="card">
              <div className="card-label">quality &amp; reporting</div>
              <div className="card-title">Checks · review · feedback</div>
              <div className="card-body">
                Double-checking labels, doing spot checks, and sharing feedback so
                everyone improves quality together.
              </div>
              <ul className="card-bullets">
                <li>Peer review on tricky clips</li>
                <li>Noting common error patterns</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-title">communication &amp; tools</div>
          <div className="card-grid">
            <div className="card">
              <div className="card-label">dashboards</div>
              <div className="card-title">Power BI · basic SQL</div>
              <div className="card-body">
                Comfortable reading simple dashboards and contributing structured
                data for reporting.
              </div>
            </div>
            <div className="card">
              <div className="card-label">collaboration</div>
              <div className="card-title">documentation · KT · sync-ups</div>
              <div className="card-body">
                Writing down processes, sharing learnings with peers, and keeping
                communication clear with leads and engineers.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
