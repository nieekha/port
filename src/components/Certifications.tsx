import React from 'react';
import { ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  logo: { src: string; alt: string };
  skills?: string[];
  credentialId?: string;
  credentialUrl?: string;
}

const certifications: Certification[] = [
  {
    title: 'Microsoft Azure AI Essentials Professional Certificate',
    issuer: 'Microsoft & LinkedIn Learning',
    logo: { src: '/logos/microsoft.svg', alt: 'Microsoft logo' },
    date: 'Dec 2025',
    skills: ['Machine Learning', 'Azure AI Studio', 'Generative AI'],
    credentialId: '929c020370dd4adf49300ef64be0a95702e9cc64bdaedef50616946de6c35d50',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/929c020370dd4adf49300ef64be0a95702e9cc64bdaedef50616946de6c35d50'
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    logo: { src: '/logos/ibm.svg', alt: 'IBM logo' },
    date: 'Dec 2025',
    skills: ['Machine Learning', 'NLP', 'Computer Vision', 'AI Ethics'],
    credentialId: '52dec9ba-f27c-4bab-b096-c4453bfac439',
    credentialUrl: 'https://www.credly.com/badges/52dec9ba-f27c-4bab-b096-c4453bfac439'
  },
  {
    title: 'AWS Blockchain Node Runners for BNB Chain',
    issuer: 'Binance Academy & AWS',
    logo: { src: '/logos/binance.svg', alt: 'Binance logo' },
    date: 'Nov 2025',
    credentialId: '79a521cf258f63ff1953f8307049af56a00a183a6f3fddc26e624c08cd1d5177',
    credentialUrl: 'https://www.binance.com/en/academy/courses/certificate/79a521cf258f63ff1953f8307049af56a00a183a6f3fddc26e624c08cd1d5177'
  }
];

interface CertificationsProps {
  theme: 'light' | 'dark';
}

const Certifications: React.FC<CertificationsProps> = ({ theme }) => {
  return (
    <section id="certifications" className={`py-24 px-6 lg:px-12 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-3xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Certifications
        </h2>
        <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} mb-12 max-w-2xl`}>
          Courses I've completed to build on my work in AI and cloud.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className={`flex gap-5 p-6 rounded-lg transition-all duration-300 ${
                theme === 'dark' ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className={`shrink-0 h-12 w-12 rounded-lg bg-white flex items-center justify-center p-2.5 ${
                theme === 'dark' ? '' : 'ring-1 ring-gray-200'
              }`}>
                <img src={cert.logo.src} alt={cert.logo.alt} className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <h3 className={`text-lg font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {cert.title}
                </h3>
                <p className={`text-sm mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {cert.issuer} · {cert.date}
                </p>
                {cert.skills && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill) => (
                      <span key={skill} className={`px-3 py-1 text-sm rounded-full ${
                        theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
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
                    <span>Show credential</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
