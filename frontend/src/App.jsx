import { Routes, Route } from "react-router-dom";
import Auth from "./pages/auth";
import Home from "./pages/home";
import Editor from "./pages/editor"

function App() {
  return(
    <Routes>
      <Route path="/synapse/auth" element={<Auth />} />
      <Route path="/synapse/home" element={<Home />} />
      <Route path="/synapse/editor" element={<Editor />} />
    </Routes>
  );
}

export default App;
