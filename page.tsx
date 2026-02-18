import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import FeaturedProducts from '@/components/FeaturedProducts';
import Testimonials from '@/components/Testimonials';
import InstagramGallery from '@/components/InstagramGallery';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <SmoothScroll>
      <main className="bg-[#0c0617] min-h-screen text-white selection:bg-lime-500/30 selection:text-lime-100 scroll-smooth">
        <Header />

        {/* Hero doesn't need reveal, it handles its own internal entrance */}
        <Hero />

        <Reveal>
          <About />
        </Reveal>

        <Reveal>
          <FeaturedProducts />
        </Reveal>

        <Reveal>
          <Testimonials />
        </Reveal>

        <Reveal>
          <InstagramGallery />
        </Reveal>

        <Footer />
      </main>
    </SmoothScroll>
  );
}
