export const routePreload: Record<string, () => Promise<unknown>> = {
  '/experience': () => import('../pages/ExperiencePage'),
  '/projects': () => import('../pages/ProjectsPage'),
  '/skills': () => import('../pages/SkillsPage'),
  '/certs': () => import('../pages/CertsPage'),
  '/achievements': () => import('../pages/AchievementsPage'),
  '/contact': () => import('../pages/ContactPage'),
};

export const preloadRoute = (to: string) => {
  void routePreload[to]?.();
};
