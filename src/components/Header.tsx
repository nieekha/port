import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Link, normalizePath, usePath } from '../router';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Experience', to: '/experience/' },
  { label: 'Projects', to: '/projects/' },
  { label: 'Playground', to: '/playground/' },
  { label: 'Certifications', to: '/certifications/' },
  { label: 'Contact', to: '/#contact' }
];

interface HeaderProps {
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, onThemeToggle }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const path = usePath();
  const isActive = (to: string) => !to.includes('#') && normalizePath(to) === path;
  const closeMenu = () => setIsMenuOpen(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const ThemeToggle = () => (
    <div className="flex items-center gap-2">
      <Sun 
        size={16} 
        className={`transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          theme === 'dark' ? 'text-gray-400 scale-90 opacity-50' : 'text-yellow-500 scale-100 opacity-100'
        }`}
      />
      <button
        onClick={onThemeToggle}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          theme === 'dark' ? 'bg-blue-600' : 'bg-gray-200'
        }`}
        role="switch"
        aria-checked={theme === 'dark'}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-md ${
            theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
        <span className="sr-only">Toggle theme</span>
      </button>
      <Moon 
        size={16} 
        className={`transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          theme === 'dark' ? 'text-blue-400 scale-100 opacity-100' : 'text-gray-400 scale-90 opacity-50'
        }`}
      />
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? theme === 'dark'
            ? 'bg-gray-900 shadow-lg py-4'
            : 'bg-white shadow-sm py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link
          to="/"
          onClick={closeMenu}
          className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
            theme === 'dark' ? 'text-white hover:text-blue-400' : 'text-gray-900 hover:text-blue-600'
          }`}
        >
          main.<span className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}>tsx</span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-8">
          <ul className="flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                  className={`${
                    isActive(item.to)
                      ? theme === 'dark' ? 'text-blue-400 after:w-full' : 'text-blue-600 after:w-full'
                      : theme === 'dark' ? 'text-gray-300 hover:text-blue-400 after:w-0' : 'text-gray-700 hover:text-blue-600 after:w-0'
                  } transition-all duration-300 relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>

        <div className="flex items-center space-x-4 lg:hidden">
          <ThemeToggle />
          <button
            className={`${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            } focus:outline-none`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className={`lg:hidden absolute top-full left-0 w-full shadow-md transition-colors duration-300 ${
          theme === 'dark' ? 'bg-gray-900' : 'bg-white'
        }`}>
          <ul className="py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={closeMenu}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                  className={`block py-3 px-6 transition-all duration-300 ${
                    isActive(item.to)
                      ? theme === 'dark' ? 'text-blue-400 bg-gray-800' : 'text-blue-600 bg-gray-50'
                      : theme === 'dark'
                        ? 'text-gray-300 hover:text-blue-400 hover:bg-gray-800'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;