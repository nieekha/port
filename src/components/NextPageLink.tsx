import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router';

interface NextPageLinkProps {
  theme: 'light' | 'dark';
  surface: 'gray' | 'white';
  to: string;
  eyebrow: string;
  label: string;
}

const NextPageLink: React.FC<NextPageLinkProps> = ({ theme, surface, to, eyebrow, label }) => (
  <section className={`px-6 lg:px-12 pb-24 transition-colors duration-300 ${
    theme === 'dark' ? 'bg-gray-900' : surface === 'gray' ? 'bg-gray-50' : 'bg-white'
  }`}>
    <div className="max-w-6xl mx-auto">
      <Link
        to={to}
        className={`group flex items-center justify-between gap-6 rounded-lg p-8 transition-all duration-300 hover:shadow-xl ${
          theme === 'dark' ? 'bg-gray-800' : surface === 'gray' ? 'bg-white' : 'bg-gray-50'
        }`}
      >
        <div>
          <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{eyebrow}</p>
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{label}</p>
        </div>
        <ArrowRight
          size={28}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${
            theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
          }`}
        />
      </Link>
    </div>
  </section>
);

export default NextPageLink;
