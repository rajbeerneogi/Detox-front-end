import ReactMarkdown from "react-markdown";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaRedo } from "react-icons/fa";

const Results = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const image = state?.image;
  const result = state?.result;

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!image) return;

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  if (!result) return <Navigate to="/" replace />;

  return (
    <div className="screen results-page">
      <button className="back-link" onClick={() => navigate("/")}>
        <FaArrowLeft /> Dashboard
      </button>

      <div className="results-heading">
        <span className="eyebrow">DETOX ANALYSIS</span>
        <h1>Sample assessment</h1>
        <p>Your AI-generated visual observations are ready.</p>
      </div>

      {preview && (
        <div className="card">
          <p className="eyebrow">YOUR SAMPLE</p>
          <img
            className="photo-thumb"
            src={preview}
            alt="Uploaded water sample"
          />
        </div>
      )}

      <div className="card analysis-card">
        <p className="eyebrow">AI VISUAL ASSESSMENT</p>
     <div className="analysis-content">
     <ReactMarkdown>
      {typeof result.analysis === "string" ? result.analysis : JSON.stringify(result.analysis, null, 2)}
      </ReactMarkdown>
    </div>
      </div>

      {result.disclaimer && (
        <div className="disclaimer-card">
          <strong>Important limitation</strong>
          <p>{result.disclaimer}</p>
        </div>
      )}

      <button
        className="primary-button"
        onClick={() => navigate("/capture")}
      >
        <FaRedo /> Analyse another sample
      </button>

      <p className="capture-footnote">
        Image-based observations cannot establish whether water is safe to drink.
        Confirm water quality using appropriate instruments or certified
        laboratory testing.
      </p>
    </div>
  );
};

export default Results;
