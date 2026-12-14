import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PreviewBar from "./components/PreviewBar";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import GrowthPage from "./pages/GrowthPage";
import WellnessPage from "./pages/WellnessPage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <Router>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <PreviewBar />
      <Header />
      <ScrollToTop />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/growth-and-development" element={<GrowthPage />} />
          <Route path="/health-and-wellness" element={<WellnessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
