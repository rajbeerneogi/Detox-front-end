import { useNavigate } from "react-router-dom";
import {
  FaCamera,
  FaCloudUploadAlt,
  FaWater,
  FaMicroscope,
  FaShieldAlt,
} from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="dashboard screen">
      <nav className="top-nav">
        <div className="brand-row">
          <div className="brand-mark">
            <FaWater />
          </div>
          <span className="brand-name">DETOX</span>
        </div>

        <span className="system-status">
          <span className="status-dot" />
          AI SYSTEM
        </span>
      </nav>

      <section className="hero">
        <span className="eyebrow">AI-ASSISTED WATER ASSESSMENT</span>

        <h1>
          Understand your water.
          <br />
          <span>One sample at a time.</span>
        </h1>

        <p className="hero-sub">
          AI-assisted visual water assessment designed to make
          water-quality awareness more accessible.
        </p>

        <button
          className="scan-button"
          onClick={() => navigate("/capture")}
          aria-label="Start water sample analysis"
        >
          <span className="ripple" />
          <span className="ripple r2" />
          <span className="ripple r3" />

          <span className="scan-core">
            <FaCamera />
          </span>
        </button>

        <p className="scan-hint">TAP TO SCAN YOUR SAMPLE</p>

        <div className="upload-choices">
          <button
            className="primary-button"
            onClick={() => navigate("/capture")}
          >
            <FaCamera style={{ fontSize: "1.25rem" }} />
            Take image
          </button>

          <button
            className="secondary-button"
            onClick={() => navigate("/capture")}
          >
            <FaCloudUploadAlt style={{ fontSize: "1.25rem" }} />
            Upload image
          </button>
        </div>
      </section>

      <section className="feature-grid">
        <article className="feature-card">
          <FaMicroscope />
          <h3>Visual analysis</h3>
          <p>AI-assisted observations of visible water characteristics.</p>
        </article>

        <article className="feature-card">
          <FaShieldAlt />
          <h3>Responsible insights</h3>
          <p>Clear explanations of what image analysis can and cannot tell you.</p>
        </article>

        <article className="feature-card">
          <FaWater />
          <h3>Water awareness</h3>
          <p>A starting point for further water-quality investigation.</p>
        </article>
      </section>

      <section className="safety-note">
        <FaShieldAlt />
        <div>
          <strong>Know the limits of visual analysis</strong>
          <p>
            A photograph cannot measure pH, dissolved solids, bacteria,
            heavy metals, or establish drinking-water safety. Use
            appropriate testing equipment or certified laboratory analysis.
          </p>
        </div>
      </section>

      <footer className="dashboard-footer">
        DETOX • AI-ASSISTED WATER ASSESSMENT- Developed by <a href="https://github.com/rajbeerneogi" target="_blank" rel="noopener noreferrer">Rajbeer Neogi</a>
      </footer>
    </main>
  );
};

export default Home;