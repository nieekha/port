import React from 'react';
import { ExternalLink } from 'lucide-react';
import experience from '../data/experienceData';

interface ExperienceProps {
  theme: 'light' | 'dark';
}

const Experience: React.FC<ExperienceProps> = ({ theme }) => {
  const dark = theme === 'dark';
  const muted = dark ? 'text-gray-400' : 'text-gray-500';

  return (
    <section
      id="experience"
      className={`py-24 px-6 lg:px-12 transition-colors duration-300 ${dark ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="max-w-3xl mx-auto">
        <h1 className={`text-3xl font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Experience</h1>
        <p className={`max-w-2xl ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
          My work, most recent first, followed by volunteering.
        </p>

        {/* Key to the two kinds of bubble */}
        <div className={`mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm ${muted}`}>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-blue-600" />
            Work
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`h-3 w-3 rounded-full border-2 border-blue-600 ${dark ? 'bg-gray-900' : 'bg-gray-50'}`}
            />
            Volunteering
          </span>
        </div>

        <ol className="relative mt-12">
          {/* The line the bubbles sit on */}
          <span
            aria-hidden="true"
            className={`absolute left-[11px] top-3 bottom-3 w-0.5 rounded-full ${dark ? 'bg-gray-700' : 'bg-gray-200'}`}
          />

          {experience.map((item, i) => {
            const volunteer = item.kind === 'volunteer';
            return (
              <li
                key={`${item.title}-${item.org}`}
                className="relative pl-10 sm:pl-12 pb-8 last:pb-0 motion-safe:animate-hero-in"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                {/* The bubble: filled for work, hollow for volunteering, haloed while current */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 h-6 w-6 rounded-full ring-4 ${
                    volunteer
                      ? `border-[3px] border-blue-600 ${dark ? 'bg-gray-900' : 'bg-gray-50'}`
                      : 'bg-blue-600'
                  } ${
                    item.current
                      ? dark ? 'ring-blue-500/30' : 'ring-blue-200'
                      : dark ? 'ring-gray-900' : 'ring-gray-50'
                  }`}
                />

                <article className={`rounded-lg p-6 transition-colors duration-300 ${dark ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-sm font-semibold ${dark ? 'text-blue-400' : 'text-blue-600'}`}>{item.date}</span>
                    {/* "Ongoing" already says it, so the tag only follows date ranges */}
                    {item.current && item.date.endsWith('Present') && (
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        dark ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-800'
                      }`}>
                        Current
                      </span>
                    )}
                    {volunteer && (
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        dark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}>
                        Volunteering
                      </span>
                    )}
                  </div>

                  <h2 className={`text-xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{item.title}</h2>
                  <p className={`text-sm mt-1 ${muted}`}>
                    {item.org}
                    {item.location && <> · {item.location}</>}
                  </p>
                  <p className={`mt-3 leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>{item.description}</p>

                  {item.clients && (
                    <>
                      <h3 className={`mt-5 mb-2 text-xs font-semibold uppercase tracking-wider ${muted}`}>
                        Client websites
                      </h3>
                      <ul className="space-y-1">
                        {item.clients.map((client) => (
                          <li key={client.name} className="flex items-start gap-2.5 text-sm py-1">
                            <span aria-hidden="true" className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${dark ? 'bg-gray-500' : 'bg-gray-400'}`} />
                            <span>
                              {client.href ? (
                                <a
                                  href={client.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={`inline-flex items-center gap-1.5 font-medium hover:underline ${
                                    dark ? 'text-blue-400' : 'text-blue-600'
                                  }`}
                                >
                                  {client.name}
                                  <ExternalLink size={13} aria-hidden="true" />
                                </a>
                              ) : (
                                <span className={`font-medium ${dark ? 'text-gray-200' : 'text-gray-800'}`}>{client.name}</span>
                              )}
                              {client.note && <span className={muted}> · {client.note}</span>}
                              <span className={`block mt-0.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{client.about}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {item.links && (
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                      {item.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-sm font-medium hover:underline ${
                            dark ? 'text-blue-400' : 'text-blue-600'
                          }`}
                        >
                          {link.label}
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
