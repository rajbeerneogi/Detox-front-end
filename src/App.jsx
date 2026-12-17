import { Routes, Route } from "react-router-dom";
import Home from "./Componets/Home.jsx";
import Capture from "./Componets/Capture.jsx";
import Analyzing from "./Componets/Analyzing.jsx";
import Results from "./Componets/Results.jsx";
import "./app.css";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/capture" element={<Capture />} />
      <Route path="/analyzing" element={<Analyzing />} />
      <Route path="/result" element={<Results />} />
    </Routes>
  );
}

export default App;