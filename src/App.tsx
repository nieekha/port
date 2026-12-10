import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Playground from './components/Playground';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NextPageLink from './components/NextPageLink';
import { usePath, scrollToHash } from './router';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Check for saved theme preference or system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
    setTheme(savedTheme as 'light' | 'dark');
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

  const path = usePath();

  // Page title, unknown paths, and scrolling when the page changes
  useEffect(() => {
    if (!['/', '/projects', '/playground', '/certifications'].includes(path)) {
      history.replaceState(null, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
      return;
    }
    document.title =
      path === '/projects' ? 'Projects | Nitesh Panthi'
      : path === '/playground' ? 'Playground | Nitesh Panthi'
      : path === '/certifications' ? 'Certifications | Nitesh Panthi'
      : 'Crafted by Nitesh';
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
        {path === '/projects' ? (
          <div className={`pt-12 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <Projects theme={theme} />
            <NextPageLink theme={theme} surface="gray" to="/playground" eyebrow="Want something more playful?" label="Play my browser games" />
          </div>
        ) : path === '/certifications' ? (
          <div className={`pt-12 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <Certifications theme={theme} showAll />
            <NextPageLink theme={theme} surface="gray" to="/projects" eyebrow="See the skills in action" label="Browse my projects" />
          </div>
        ) : path === '/playground' ? (
          <div className={`pt-12 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
            <Playground theme={theme} />
            <NextPageLink theme={theme} surface="white" to="/projects" eyebrow="Back to the real work" label="See my projects" />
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