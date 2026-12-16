import { Navigate, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Governance from "./pages/Governance";
import Software from "./pages/Software";
import About from "./pages/About";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="governance" element={<Governance />} />
        <Route path="software" element={<Software />} />
        <Route path="about" element={<About />} />
        <Route path="projects/:slug" element={<CaseStudy />} />
        <Route path="resume" element={<Resume />} />
        {/* the resume's old address */}
        <Route path="top-secret" element={<Navigate to="/resume" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
