import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

// Pages
import HomePage from "./pages/Home/HomePage";
import SpectrumBusinessPage from "./pages/Spectrum Business/SpectrumBusinessPage";
import ATTBusinessPage from "./pages/AT&T Business/ATTBusinessPage";
import ComcastBusinessPage from "./pages/Comcast Business/ComcastBusinessPage";
import AccBusinessPage from "./pages/Acc Business/AccBusinessPage";
import RingCentral from "./pages/RingCentral/RingCentral";
import Contact from "./pages/Contact/Contact";
import About from "./pages/About/About";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/internet/spectrum-business" element={<SpectrumBusinessPage />} />
          <Route path="/internet/att-business" element={<ATTBusinessPage />} />
          <Route path="/internet/comcast-business" element={<ComcastBusinessPage />} />
          <Route path="/internet/acc-business" element={<AccBusinessPage />} />
          <Route path="/internet/ringcentral" element={<RingCentral />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/about-us" element={<About />} />
      
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
