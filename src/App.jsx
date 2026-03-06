import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import ExperienceEducation from './components/ExperienceEducation';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="app-container bg-gradient-animate">
      <Navbar />

      <main>
        <Hero />
        <Skills />
        <Projects />
        <ExperienceEducation />
        <Achievements />
        <Contact />
      </main>

      <footer className="footer glass">
        <div className="container">
          <p>© {new Date().getFullYear()} Shreya Sharma. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
