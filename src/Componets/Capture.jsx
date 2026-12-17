import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCamera, FaCloudUploadAlt } from "react-icons/fa";

const CAMERA_ERRORS = {
  NotAllowedError: "Camera permission was blocked. Allow it in your browser settings, or upload a photo instead.",
  NotFoundError: "No camera was found on this device. You can upload a photo instead.",
  NotReadableError: "The camera is being used by another app.",
  OverconstrainedError: "This camera isn’t supported. You can upload a photo instead.",
};

const MAX_SIDE = 1280; // shrink camera photos so the upload stays fast

const Capture = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileRef = useRef(null);

  const [imageFile, setImageFile] = useState(null); // always a File
  const [preview, setPreview] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [error, setError] = useState("");

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setIsCameraOpen(false);
  };

  // Turn the camera off if the user leaves this page
  useEffect(() => () => stopCamera(), []);

  // Free the preview URL when it changes or on unmount
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  // THE MISSING PIECE: connect the stream to the <video> element
  useEffect(() => {
    const video = videoRef.current;
    if (isCameraOpen && video && streamRef.current) {
      video.srcObject = streamRef.current;
      video.play().catch(() => {});
    }
  }, [isCameraOpen]);

  const startCamera = async () => {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("The camera isn’t available here. It only works on HTTPS or localhost. You can upload a photo instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setImageFile(null);
      setPreview(null);
      setIsCameraOpen(true);
    } catch (err) {
      setError(CAMERA_ERRORS[err.name] || "Couldn’t start the camera. You can upload a photo instead.");
    }
  };

  const captureImage = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) {
      setError("The camera is still starting. Try again in a second.");
      return;
    }
    const scale = Math.min(1, MAX_SIDE / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("Couldn’t capture the photo. Please try again.");
          return;
        }
        const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
        stopCamera();
      },
      "image/jpeg",
      0.9
    );
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be chosen again
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, WEBP, etc.).");
      return;
    }
    setError("");
    stopCamera();
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const analyze = () => navigate("/analyzing", { state: { image: imageFile } });

  return (
    <main className="capture-page screen">
      <button className="back-link" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back to Home
      </button>

      <div className="capture-heading">
        <h1>Capture Water Sample</h1>
        <p>Take a photo or upload an image</p>
      </div>

      <div className="camera-frame">
        {isCameraOpen ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : preview ? (
          <img
            src={preview}
            alt="Selected water sample"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div className="camera-placeholder">
            <p>Camera or upload will open here</p>
          </div>
        )}
        {!isCameraOpen && preview && <div className="scan-line" />}
      </div>

      {error && <p className="capture-error">{error}</p>}

      {isCameraOpen ? (
        <button className="primary-button" onClick={captureImage} style={{ marginBottom: "12px" }}>
          <FaCamera style={{ fontSize: "1.25rem" }} />
          Capture image
        </button>
      ) : (
        <button className="primary-button" onClick={startCamera} style={{ marginBottom: "12px" }}>
          <FaCamera style={{ fontSize: "1.25rem" }} />
          {preview ? "Retake with camera" : "Take image"}
        </button>
      )}

      <button
        className="secondary-button"
        onClick={() => fileRef.current?.click()}
        style={{ marginBottom: "12px" }}
      >
        <FaCloudUploadAlt style={{ fontSize: "1.25rem" }} />
        Upload image
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleUpload}
        style={{ display: "none" }}
      />

      {preview && !isCameraOpen && (
        <button className="primary-button" onClick={analyze}>
          Analyze sample
        </button>
      )}

      <p className="capture-footnote">Image will be sent to the backend for AI analysis</p>
    </main>
  );
};

export default Capture;