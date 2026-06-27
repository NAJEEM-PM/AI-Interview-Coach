import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Generate from "./pages/Generate";
import Loading from "./pages/Loading";
import Questions from "./pages/Questions";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/generate" element={<Generate />} />

        <Route path="/loading" element={<Loading />} />

        <Route path="/questions" element={<Questions />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;