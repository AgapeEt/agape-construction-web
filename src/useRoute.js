import { useEffect, useState } from 'react';
import { sectorsData } from './data/sectors';

// Hash addresses (#about, #project-club-house) rather than plain paths, so
// links and refreshes work on any static host without rewrite rules.
const TABS = ['home', 'portfolio', 'about', 'contact'];
const PROJECT = 'project-';

const readRoute = () => {
  const page = window.location.hash.slice(1);
  if (page.startsWith(PROJECT)) {
    const sector = sectorsData.find((s) => s.id === page.slice(PROJECT.length)) || null;
    return { tab: 'portfolio', sector };
  }
  return { tab: TABS.includes(page) ? page : 'home', sector: null };
};

export const projectHref = (sector) => `#${PROJECT}${sector.id}`;

export const goToTab = (tab) => {
  window.location.hash = tab;
};

export const goToProject = (sector) => {
  window.location.hash = projectHref(sector);
};

export function useRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    // The app scrolls to the top itself on every page change
    window.history.scrollRestoration = 'manual';
    const onChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
