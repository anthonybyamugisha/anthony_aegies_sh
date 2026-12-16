import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <Projects limit={2} showViewAll />
      <Skills />
      <Certifications limit={4} showFilters />
      <Contact index="05" />
    </>
  );
};

export default HomePage;
