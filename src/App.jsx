import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Options from "./pages/Options";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/options" element={<Options />} />
    </Routes>
  );
}

export default App;
