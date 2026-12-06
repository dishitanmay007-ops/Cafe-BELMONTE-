import {AboutSection} from './components/AboutSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Hero} from './components/Hero';
import {MenuSection} from './components/MenuSection';
import {Navbar} from './components/Navbar';
import {ReservationAndContact} from './components/ReservationAndContact';
import {TestimonialsSection} from './components/TestimonialsSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] text-[#231710]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationAndContact />
      </main>
      <Footer />
    </div>
  );
}
