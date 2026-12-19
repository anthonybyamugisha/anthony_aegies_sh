import { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackgroundFx from './components/layout/BackgroundFx';
import HudFrame from './components/layout/HudFrame';
import RouteTransition from './components/layout/RouteTransition';
import ThemeTransition from './components/layout/ThemeTransition';
import HomePage from './pages/HomePage';

const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectCaseStudyPage = lazy(() => import('./pages/ProjectCaseStudyPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const CertsPage = lazy(() => import('./pages/CertsPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="flex items-center gap-3 text-neon text-xs">
      <span className="w-2 h-4 bg-neon animate-blink" />
      <span>loading module</span>
    </div>
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  const reduced = useReducedMotion();

  const initial = reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 };
  const animate = reduced
    ? { opacity: 1, y: 0, transition: { duration: 0 } }
    : { opacity: 1, y: 0, transition: { duration: 0.38, delay: 0.16, ease: EASE_OUT } };
  // Route changes are covered by the RouteTransition wipe, so pages animate in
  // on mount. An outer AnimatePresence mode="wait" previously stalled here with
  // lazy Suspense routes, leaving the old page on screen after the URL changed.
  return (
    <motion.div key={location.pathname} className="page-fx" initial={initial} animate={animate}>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<Navigate to="/achievements" replace />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/certs" element={<CertsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </motion.div>
  );
};

function App() {
  return (
    <Router>
      <BackgroundFx />
      <HudFrame />
      <ScrollToTop />

      <div className="relative flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1">
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>

      <RouteTransition />
      <ThemeTransition />
    </Router>
  );
}

export default App;
