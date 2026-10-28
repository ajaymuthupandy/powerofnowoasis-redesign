import About from "@/components/About";
import Classes from "@/components/Classes";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Lightbox from "@/components/Lightbox";
import { MotionProvider } from "@/components/Motion";
import Retreats from "@/components/Retreats";
import Reviews from "@/components/Reviews";
import Training from "@/components/Training";
import Why from "@/components/Why";

export default function Home() {
  return (
    <MotionProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Training />
        <Retreats />
        <Classes />
        <Why />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <Lightbox />
    </MotionProvider>
  );
}
