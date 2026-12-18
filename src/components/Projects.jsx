import './projects.css';
import { motion, useReducedMotion } from 'framer-motion';

const projects = [
  {
    title: 'SkillVault',
    status: 'In progress',
    description: 'A full-stack micro-credential aggregator with learner and employer views.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'Weather Dashboard',
    description: 'A weather dashboard with city search, temperature, humidity and weather icons.',
    technologies: ['JavaScript', 'OpenWeather API', 'CSS'],
    repository: 'https://github.com/rupender2005/Weather_website',
    demo: 'https://weather-website-zeta-eosin.vercel.app/',
  },
  {
    title: 'Personal Portfolio',
    description: 'A responsive portfolio showcasing projects, education and contact details.',
    technologies: ['React', 'Vite', 'CSS'],
    repository: 'https://github.com/rupender2005/Portfolio_website',
  },
];

export default function Projects() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="projects" className="projects-section">
      <p className="slabel">// projects</p>
      <h2>What I’ve Built</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            className="pcard"
            whileHover={reducedMotion ? undefined : { y: -4 }}
          >
            <div className="project-heading">
              <h3>{project.title}</h3>
              {project.status && <span className="project-status">{project.status}</span>}
            </div>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span className="ttag" key={technology}>{technology}</span>
              ))}
            </div>
            <div className="project-links">
              {project.repository && <a href={project.repository}>GitHub ↗</a>}
              {project.demo && <a href={project.demo}>Live demo ↗</a>}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
