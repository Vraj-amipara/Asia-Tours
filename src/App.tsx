/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SmoothScroll } from "./components/SmoothScroll.tsx";
import { ScrollToTop } from "./components/ScrollToTop.tsx";
import { Navbar } from "./components/Navbar.tsx";
import { Footer } from "./components/Footer.tsx";
import { Home } from "./pages/Home.tsx";
import { CustomizedTour } from "./pages/CustomizedTour.tsx";
import { DestinationPage } from "./pages/DestinationPage.tsx";
import { JapanDestination } from "./pages/JapanDestination.tsx";
import { SouthKoreaDestination } from "./pages/SouthKoreaDestination.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SmoothScroll>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customized" element={<CustomizedTour />} />
          <Route path="/destination/japan" element={<JapanDestination />} />
          <Route path="/destination/south-korea" element={<SouthKoreaDestination />} />
          <Route path="/destination/:slug" element={<DestinationPage />} />
        </Routes>
        <Footer />
      </SmoothScroll>
    </BrowserRouter>
  );
}
