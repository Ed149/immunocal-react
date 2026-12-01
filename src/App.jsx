import CallToAction from './components/CallToAction';
import Faq from './components/Faq';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Glutathione from './components/Glutathione';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Products from './components/Products';
import Science from './components/Science';
import Testimonials from './components/Testimonials';
import TrustStrip from './components/TrustStrip';
import Videos from './components/Videos';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Glutathione />
        <Products />
        <Science />
        <Videos />
        <Testimonials />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
