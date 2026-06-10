import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import TopSecret from "./pages/TopSecret";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects/:slug" element={<CaseStudy />} />
        <Route path="top-secret" element={<TopSecret />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
