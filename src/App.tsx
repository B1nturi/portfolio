import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Stats } from './components/sections/Stats';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';
import { useGitHubUser, useGitHubRepos } from './hooks/useGitHub';
import { GITHUB_USERNAME } from './data';

function App() {
  const { user, loading: userLoading } = useGitHubUser(GITHUB_USERNAME);
  const { repos, loading: reposLoading, error: reposError } = useGitHubRepos(GITHUB_USERNAME);

  return (
    <div className="min-h-screen bg-surface-light dark:bg-surface-dark font-body transition-colors duration-300">
      <Navbar />
      <main>
        <Hero user={user} loading={userLoading} />
        <About user={user} />
        <Skills />
        <Projects repos={repos} loading={reposLoading} error={reposError} />
        <Stats user={user} repos={repos} loading={userLoading || reposLoading} />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
