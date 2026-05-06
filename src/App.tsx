/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar, { Hero } from "./components/Hero";
import LogoMarquee from "./components/LogoMarquee";
import Discovery from "./components/Discovery";
import FeaturedWork from "./components/FeaturedWork";
import Legacy from "./components/Legacy";
import WhatsNew from "./components/WhatsNew";
import Footer, { ReadyToRise } from "./components/Footer";

export default function App() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <Discovery />
      <FeaturedWork />
      <Legacy />
      <WhatsNew />
      <ReadyToRise />
      <Footer />
    </main>
  );
}
