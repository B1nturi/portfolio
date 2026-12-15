import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { PointerLayer } from './components/motion/PointerLayer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    // reducedMotion="user": visitors who turn off motion in their OS get fades only, no movement.
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <div aria-hidden="true" className="site-grid" />
        <PointerLayer />
        <header>
          <Navbar />
        </header>
        <main id="main-content">
          <Hero />
          <Projects />
          <About />
          <div className="mx-auto grid max-w-6xl gap-5 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <Experience />
            <Education />
          </div>
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
