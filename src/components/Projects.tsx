import React, { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectData } from '../data/projectsData';
import projectsData from '../data/projectsData';
import ViewToggle, { useCardView, type CardView } from './ViewToggle';

interface ProjectCardProps {
  project: ProjectData;
  theme: 'light' | 'dark';
  view: CardView;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, theme, view }) => {
  const [isHovered, setIsHovered] = useState(false);
  const list = view === 'list';

  return (
    <div 
      className={`group h-full flex flex-col rounded-lg overflow-hidden transition duration-300 hover:shadow-xl ${
        list ? 'md:flex-row md:gap-6 md:p-6' : ''
      } ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative overflow-hidden h-60 shrink-0 ${
        list ? 'md:h-auto md:w-64 lg:w-80 md:aspect-[16/10] md:self-start md:rounded-md' : ''
      }`}>
        <img 
          src={project.image} 
          alt={`Screenshot of ${project.title}`} 
          loading="lazy" 
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-105' : 'scale-100'}`}
        />
        <div className={`absolute inset-0 bg-gradient-to-b from-transparent ${
          theme === 'dark' ? 'to-gray-900/80' : 'to-gray-900/70'
        } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
      </div>
      <div className={`p-6 flex-1 flex flex-col ${list ? 'md:p-0' : ''}`}>
        <h2 className={`text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors duration-300 ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>{project.title}</h2>
        <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} mb-4`}>{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span key={index} className={`px-3 py-1 text-sm rounded-full ${
              theme === 'dark' 
                ? 'bg-gray-700 text-gray-300' 
                : 'bg-gray-100 text-gray-700'
            }`}>
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4 mt-auto">
          {project.note && !project.liveUrl && !project.githubUrl && (
            <span className={`text-sm italic ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              {project.note}
            </span>
          )}
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center gap-1 transition-colors duration-300 ${
                theme === 'dark' 
                  ? 'text-blue-400 hover:text-blue-300' 
                  : 'text-blue-600 hover:text-blue-800'
              }`}
            >
              <span>Live Demo</span>
              <ArrowUpRight size={16} />
            </a>
          )}
          {project.githubUrl && (
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center gap-1 transition-colors duration-300 ${
                theme === 'dark' 
                  ? 'text-gray-300 hover:text-white' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <span>GitHub</span>
              <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

interface ProjectsProps {
  theme: 'light' | 'dark';
}

const Projects: React.FC<ProjectsProps> = ({ theme }) => {
  const [view, setView] = useCardView();

  return (
    <section id="projects" className={`py-24 px-6 lg:px-12 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between gap-6 mb-12">
          <div>
            <h1 className={`text-3xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              My Projects
            </h1>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} max-w-2xl`}>
              Real work I've built and shipped: company and NGO websites, online stores, AI projects and a web app for a family.
            </p>
          </div>
          <ViewToggle theme={theme} view={view} onChange={setView} />
        </div>
        <div
          key={view}
          className={`grid grid-cols-1 gap-8 motion-safe:animate-view-in ${view === 'grid' ? 'md:grid-cols-2 md:auto-rows-fr' : 'lg:auto-rows-fr'}`}
        >
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} theme={theme} view={view} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;