import { BrowserRouter, Routes, Route } from "react-router-dom";
import History from "./pages/History";
import Home from "./pages/Home";
import Generate from "./pages/Generate";
import Loading from "./pages/Loading";
import Questions from "./pages/Questions";
import NotFound from "./pages/NotFound";
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/generate" element={<Generate />} />

        <Route path="/loading" element={<Loading />} />

        <Route path="/questions" element={<Questions />} />

        <Route path="/history" element={<History />} />
        
        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;