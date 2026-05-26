import NavBar from './components/layout/NavBar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import About from './components/sections/About';
import Testimonials from './components/sections/Testimonials';
import CTA from './components/sections/CTA';
import Footer from './components/layout/Footer';
import { useDarkMode } from './hooks/useDarkMode';

function App() {
  const [isDark, toggleDark] = useDarkMode();

  return (
    <div className="bg-white dark:bg-[#0f1512] text-on-surface dark:text-[#dfe4e0] transition-colors">
      <NavBar isDark={isDark} onToggleDark={toggleDark} />
      <main className="pt-16">
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
