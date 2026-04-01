import './App.css';
import Nav from './components/Nav';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="site">
      <Nav />
      <Hero />
      <MenuSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
