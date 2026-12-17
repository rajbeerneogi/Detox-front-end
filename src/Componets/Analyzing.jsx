import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { analyzeWaterSample } from "../services/ai.js";

const Analyzing = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const image = state?.image;
  const [error, setError] = useState("");
const [slow, setSlow] = useState(false);

useEffect(() => {
  if (!image) {
    navigate("/", { replace: true });
    return;
  }
  const controller = new AbortController();
  const slowTimer = setTimeout(() => setSlow(true), 6000);

  (async () => {
    try {
      const result = await analyzeWaterSample(image, controller.signal);
      navigate("/result", { state: { image, result }, replace: true });
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Analysis failed. Please try again.");
      }
    }
  })();

  return () => {
    clearTimeout(slowTimer);
    controller.abort();
  };
}, [image, navigate]);

  return (
    <div className="analyzing-page screen">
      <div className="analyzing-rings">
        <span className="aring" />
        <span className="aring a2" />
        <span className="aring a3" />
        <div className="analyzing-icon">
          <span>DX</span>
        </div>
      </div>

      <h2>{error ? "Analysis interrupted" : "Analysing your sample"}</h2>

      <p className="analyzing-label">
        {error || "AI is examining the visible characteristics of your water sample..."}
      </p>

      {error && (
        <button
          className="primary-button"
          onClick={() => navigate("/capture")}
        >
          Try again
        </button>
      )}
    </div>
  );
};

export default Analyzing;
