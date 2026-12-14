import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-surface-light text-slate-900 transition-colors duration-300 dark:bg-surface-dark dark:text-slate-100">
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
  );
}

export default App;
