const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://detox-back-end.onrender.com";

export async function analyzeWaterSample(imageFile, signal) {
  if (!imageFile) throw new Error("Please select a water-sample image.");

  const formData = new FormData();
  formData.append("file", imageFile);

  let response;
  try {
    response = await fetch(`${API_BASE_URL.replace(/\/$/, "")}/api/analyze`, {
      method: "POST",
      body: formData,
      signal,
    });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new Error("Couldn’t reach the server. If it was idle, wait a minute and try again.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || data.error || `Server error: ${response.status}`);
  }
  return data;
}