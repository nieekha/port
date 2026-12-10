import React from 'react';
import { Gamepad2, Github } from 'lucide-react';
import ViewToggle, { useCardView } from './ViewToggle';

interface Game {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  controls: string;
  playUrl: string;
  codeUrl: string;
  credit: { label: string; name: string; url: string };
}

const games: Game[] = [
  {
    title: 'Ronin Duel',
    description:
      'A two-player pixel-art samurai fighting game. Sprite-sheet animation for every move, gravity and jumping, hit detection timed to the attack frame, health bars and a 60-second round timer.',
    image: '/projects/ronin-duel.jpg',
    technologies: ['JavaScript', 'Canvas', 'Sprite animation'],
    controls: 'P1: A/D, W, Space · P2: arrow keys, ↓ to attack',
    playUrl: 'https://nieekha.github.io/ronin-duel/',
    codeUrl: 'https://github.com/nieekha/ronin-duel',
    credit: { label: 'Built following', name: "Chris Courses' tutorial", url: 'https://www.youtube.com/@ChrisCourses' }
  },
  {
    title: 'Emberfield Trails',
    description:
      'A top-down monster-battle RPG. Walk a pixel-art town with collision maps exported from Tiled, step into tall grass for a random encounter, and fight turn-based battles with animated attacks, music and sound effects.',
    image: '/projects/emberfield-trails.jpg',
    technologies: ['JavaScript', 'Canvas', 'GSAP', 'Howler.js'],
    controls: 'WASD to walk · Space to talk · click to attack',
    playUrl: 'https://nieekha.github.io/emberfield-trails/',
    codeUrl: 'https://github.com/nieekha/emberfield-trails',
    credit: { label: 'Built following', name: "Chris Courses' tutorial", url: 'https://www.youtube.com/@ChrisCourses' }
  },
  {
    title: 'Gap Runner',
    description:
      'A one-button arcade game. Hold to grow a stick, let go to bridge the gap, and land on the red centre for double points. A small state machine drives the game loop, with procedurally generated platforms and a scrolling camera.',
    image: '/projects/gap-runner.jpg',
    technologies: ['JavaScript', 'Canvas', 'requestAnimationFrame'],
    controls: 'Hold and release the mouse or screen',
    playUrl: 'https://nieekha.github.io/gap-runner/',
    codeUrl: 'https://github.com/nieekha/gap-runner',
    credit: { label: 'Built following', name: "Hunor Márton Borbély's tutorial", url: 'https://www.youtube.com/watch?v=eue3UdFvwPo' }
  },
  {
    title: 'Paper Skies',
    description:
      'A 3D biplane flying through clouds, made only from CSS cuboids: no images, no WebGL. Move the mouse to tilt the scene, click to switch between day and night.',
    image: '/projects/paper-skies.jpg',
    technologies: ['CSS 3D transforms', 'Custom properties', 'GSAP'],
    controls: 'Move the mouse · click for night mode',
    playUrl: 'https://nieekha.github.io/paper-skies/',
    codeUrl: 'https://github.com/nieekha/paper-skies',
    credit: { label: 'Based on', name: "Jhey Tompkins' CodePen", url: 'https://codepen.io/jh3y' }
  }
];

interface PlaygroundProps {
  theme: 'light' | 'dark';
}

const Playground: React.FC<PlaygroundProps> = ({ theme }) => {
  const dark = theme === 'dark';
  const [view, setView] = useCardView();
  const list = view === 'list';

  return (
    <section id="playground" className={`py-24 px-6 lg:px-12 transition-colors duration-300 ${
      dark ? 'bg-gray-900' : 'bg-white'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between gap-6 mb-12">
          <div>
            <h1 className={`text-3xl font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
              Playground
            </h1>
            <p className={`${dark ? 'text-gray-300' : 'text-gray-600'} max-w-2xl`}>
              Browser games and experiments I built from tutorials to learn game loops, canvas animation and CSS 3D.
              They all run in the browser, so you can play them right now.
            </p>
          </div>
          <ViewToggle theme={theme} view={view} onChange={setView} />
        </div>
        <div
          key={view}
          className={`grid grid-cols-1 gap-8 motion-safe:animate-view-in ${list ? 'lg:auto-rows-fr' : 'md:grid-cols-2 md:auto-rows-fr'}`}
        >
          {games.map((game) => (
            <article
              key={game.title}
              className={`group h-full flex flex-col rounded-lg overflow-hidden transition duration-300 hover:shadow-xl ${
                list ? 'md:flex-row md:gap-6 md:p-6' : ''
              } ${
                dark ? 'bg-gray-800' : 'bg-gray-50'
              }`}
            >
              <a
                href={game.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`block relative overflow-hidden h-52 shrink-0 bg-black ${
                  list ? 'md:h-auto md:w-64 lg:w-80 md:aspect-[16/10] md:self-start md:rounded-md' : ''
                }`}
                aria-label={`Play ${game.title}`}
              >
                <img
                  src={game.image}
                  alt={`Screenshot of ${game.title}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </a>
              <div className={`p-6 flex-1 flex flex-col ${list ? 'md:p-0' : ''}`}>
                <h2 className={`text-xl font-bold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>{game.title}</h2>
                <p className={`${dark ? 'text-gray-300' : 'text-gray-600'} mb-4`}>{game.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {game.technologies.map((tech) => (
                    <span key={tech} className={`px-3 py-1 text-sm rounded-full ${
                      dark ? 'bg-gray-700 text-gray-300' : 'bg-white text-gray-700'
                    }`}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto">
                <p className={`text-sm mb-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <span className="font-medium">Controls:</span> {game.controls}
                </p>
                <p className={`text-sm mb-5 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {game.credit.label}{' '}
                  <a
                    href={game.credit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`underline underline-offset-2 ${dark ? 'hover:text-gray-200' : 'hover:text-gray-800'}`}
                  >
                    {game.credit.name}
                  </a>
                </p>
                <div className="flex gap-4">
                  <a
                    href={game.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1 transition-colors duration-300 ${
                      dark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'
                    }`}
                  >
                    <span>Play</span>
                    <Gamepad2 size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={game.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1 transition-colors duration-300 ${
                      dark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
                    }`}
                  >
                    <span>Code</span>
                    <Github size={16} aria-hidden="true" />
                  </a>
                </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Playground;
