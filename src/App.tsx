import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { Seo } from "./components/Seo";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Pricing } from "./pages/Pricing";
import { Quote } from "./pages/Quote";
import { Services } from "./pages/Services";
import { ServicePage } from "./pages/ServicePage";
import { About } from "./pages/About";
import { FaqPage } from "./pages/FaqPage";
import { Work } from "./pages/Work";
import { LangProvider } from "./i18n/lang";

/** Everything inside the router — shared by the browser app and the build-time prerender. */
export function AppRoutes() {
  return (
    <LangProvider>
      <ScrollToTop />
      <Seo />
      <Layout>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/zh" element={<Home />} />
          <Route path="/zh/work" element={<Work />} />
          <Route path="/zh/pricing" element={<Pricing />} />
          <Route path="/zh/quote" element={<Quote />} />
          <Route path="/zh/services" element={<Services />} />
          <Route path="/zh/services/:slug" element={<ServicePage />} />
          <Route path="/zh/about" element={<About />} />
          <Route path="/zh/faq" element={<FaqPage />} />
        </Routes>
        <Footer />
      </Layout>
    </LangProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
