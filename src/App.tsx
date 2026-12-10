import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Playground from './components/Playground';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NextPageLink from './components/NextPageLink';
import { usePath, scrollToHash } from './router';
import { PAGES, SITE_URL, pageMeta } from './seo';

function App() {
  // Pages are saved as HTML in the light theme; themeReady turns true once the visitor's own theme is applied
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
    setTheme(savedTheme as 'light' | 'dark');
    setThemeReady(true);
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // index.html hides the saved page from visitors whose theme or card layout differs from it.
  // Show it once their settings are applied.
  useEffect(() => {
    if (themeReady) document.documentElement.classList.remove('render-pending');
  }, [themeReady]);

  const path = usePath();
  const firstPath = useRef(true);

  // Page details, unknown paths, and scrolling when the page changes
  useEffect(() => {
    if (!PAGES.some((page) => page.route === path)) {
      history.replaceState(null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
      return;
    }
    const meta = pageMeta(path);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + meta.urlPath);

    // On the first load the browser has already placed the page (the visitor may even have
    // scrolled while it loaded), so only scroll when moving between pages
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    const hash = window.location.hash;
    requestAnimationFrame(() => {
      if (hash) scrollToHash(hash, false);
      else window.scrollTo(0, 0);
    });
  }, [path]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gray-900 text-gray-100' 
        : 'bg-white text-gray-900'
    } font-sans`}>
      <Header theme={theme} onThemeToggle={toggleTheme} />
      <main>
        {path === '/experience' ? (
          <div className={theme === 'dark' ? 'pt-12 bg-gray-900' : 'pt-12 bg-gray-50'}>
            <Experience theme={theme} />
            <NextPageLink theme={theme} surface="gray" to="/projects/" eyebrow="See what I've built" label="Browse my projects" />
          </div>
        ) : path === '/projects' ? (
          <div className={`pt-12 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <Projects theme={theme} />
            <NextPageLink theme={theme} surface="gray" to="/playground/" eyebrow="Want something more playful?" label="Play my browser games" />
          </div>
        ) : path === '/certifications' ? (
          <div className={`pt-12 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <Certifications theme={theme} showAll />
            <NextPageLink theme={theme} surface="gray" to="/projects/" eyebrow="See the skills in action" label="Browse my projects" />
          </div>
        ) : path === '/playground' ? (
          <div className={`pt-12 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
            <Playground theme={theme} />
            <NextPageLink theme={theme} surface="white" to="/projects/" eyebrow="Back to the real work" label="See my projects" />
          </div>
        ) : (
          <>
            <Hero theme={theme} />
            <About theme={theme} />
            <Certifications theme={theme} />
            <Contact theme={theme} />
          </>
        )}
      </main>
      <Footer theme={theme} />
    </div>
  );
}

export default App;