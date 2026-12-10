import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import certifications from '../data/certificationsData';
import { Link } from '../router';
import ViewToggle, { useCardView, type CardView } from './ViewToggle';

interface CertificationsProps {
  theme: 'light' | 'dark';
  /** Show every certification (the /certifications page) instead of the featured ones */
  showAll?: boolean;
}

const Certifications: React.FC<CertificationsProps> = ({ theme, showAll = false }) => {
  const list = showAll ? certifications : certifications.filter((c) => c.featured);
  const hiddenCount = certifications.length - list.length;
  const [storedView, setView] = useCardView();
  // The homepage always shows the grid; only the full page can switch layouts
  const view: CardView = showAll ? storedView : 'grid';
  const listView = view === 'list';
  // The full page's main heading; a section heading on the homepage
  const Heading = showAll ? 'h1' : 'h2';
  const CardHeading = showAll ? 'h2' : 'h3';

  return (
    <section id="certifications" className={`py-24 px-6 lg:px-12 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between gap-6 mb-12">
          <div>
            <Heading className={`text-3xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Certifications
            </Heading>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} max-w-2xl`}>
              {showAll
                ? 'Every course and training program I\'ve completed, from AI and cloud to web, mobile and hardware.'
                : 'Courses I\'ve completed to build on my work in AI and cloud.'}
            </p>
          </div>
          {showAll && <ViewToggle theme={theme} view={view} onChange={setView} />}
        </div>
        <div
          key={view}
          className={`grid grid-cols-1 motion-safe:animate-view-in ${
            listView ? 'gap-6 lg:auto-rows-fr' : 'md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-8'
          }`}
        >
          {list.map((cert) => (
            <div
              key={cert.title}
              className={`flex h-full gap-5 p-6 rounded-lg transition duration-300 ${
                theme === 'dark' ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className={`shrink-0 h-12 w-12 rounded-lg bg-white flex items-center justify-center overflow-hidden ${
                cert.logo.fill ? '' : 'p-2.5'
              } ${theme === 'dark' ? '' : 'ring-1 ring-gray-200'}`}>
                <img
                  src={cert.logo.src}
                  alt={cert.logo.alt}
                  className={`h-full w-full ${cert.logo.fill ? 'object-cover' : 'object-contain'}`}
                />
              </div>
              <div className={`min-w-0 flex-1 flex flex-col ${listView ? 'lg:flex-row lg:items-center lg:gap-8' : ''}`}>
                <div className={`min-w-0 ${listView ? 'lg:flex-1' : ''}`}>
                <CardHeading className={`text-lg font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {cert.title}
                </CardHeading>
                <p className={`text-sm mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {cert.issuer} · {cert.date}
                  {cert.detail && <> · {cert.detail}</>}
                </p>
                {cert.skills && (
                  <div className={`flex flex-wrap gap-2 mb-4 ${listView ? 'lg:mb-0' : ''}`}>
                    {cert.skills.map((skill) => (
                      <span key={skill} className={`px-3 py-1 text-sm rounded-full ${
                        theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                </div>
                <div className={`mt-auto ${listView ? 'lg:mt-0 lg:w-60 lg:shrink-0 lg:text-right' : ''}`}>
                {cert.credentialId && (
                  <p
                    className={`text-xs mb-3 truncate ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}
                    title={cert.credentialId}
                  >
                    Credential ID: <span className="font-mono">{cert.credentialId}</span>
                  </p>
                )}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 transition-colors duration-300 ${
                      theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'
                    }`}
                  >
                    <span>{cert.linkLabel ?? 'Show credential'}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {!showAll && hiddenCount > 0 && (
          <div className="mt-10">
            <Link
              to="/certifications/"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:-translate-y-1 ${
                theme === 'dark'
                  ? 'border border-gray-700 text-gray-200 hover:border-blue-400 hover:text-blue-400'
                  : 'border border-gray-300 text-gray-800 bg-white hover:border-blue-600 hover:text-blue-600'
              }`}
            >
              Show all certifications ({certifications.length})
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
