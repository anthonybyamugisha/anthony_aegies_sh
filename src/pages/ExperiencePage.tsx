import { motion } from 'framer-motion';
import Experience from '../components/Experience';
import SectionNav from '../components/ui/SectionNav';

const ExperiencePage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16"
    >
      <section id="experience" className="py-16 sm:py-24">
        <div className="px-6 sm:px-9">
          <div className="mx-auto max-w-5xl">
            <Experience index="02" />

            <div className="mt-10 sm:mt-12">
              <SectionNav
                prev={{ label: 'Achievements', to: '/achievements' }}
                next={{ label: 'Projects', to: '/projects' }}
              />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ExperiencePage;
