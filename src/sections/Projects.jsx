import { myProjects } from '../constants/index.js';

const Projects = () => {
  const project = myProjects[0];

  return (
    <section className="c-space my-20" id="projects">
      <p className="head-text">My Selected Work</p>

      <div className="grid lg:grid-cols-[1.2fr_1fr] grid-cols-1 mt-12 gap-10 lg:gap-16 w-full items-center">
        <div className="flex flex-col gap-6 relative sm:p-10 py-10 px-5">
          <div className="flex items-center gap-5">
            <img
              src={project.logo}
              alt={`${project.title} logo`}
              className="w-20 h-20 object-contain rounded-2xl shadow-[0_0_40px_rgba(255,214,10,0.25)]"
            />
            <div>
              <p className="text-white text-2xl font-semibold">{project.title}</p>
              {project.tagline && <p className="text-white-600 text-sm mt-1">{project.tagline}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-4 text-white-600 mt-2">
            <p>{project.desc}</p>
            <p>{project.subdesc}</p>
          </div>

          <div className="flex items-center justify-center gap-3 mt-2">
            {project.tags.map((tag) => (
              <div key={tag.id} className="tech-logo" title={tag.name}>
                <img src={tag.path} alt={tag.name} />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            {project.appStore && (
              <a href={project.appStore} target="_blank" rel="noopener noreferrer" aria-label="Download QA Quest on the App Store">
                <img
                  src="/assets/qa-quest/app-store-badge.svg"
                  alt="Download on the App Store"
                  className="h-12 w-auto hover:opacity-80 transition-opacity"
                />
              </a>
            )}
            {project.playStore && (
              <a href={project.playStore} target="_blank" rel="noopener noreferrer" aria-label="Get QA Quest on Google Play">
                <img
                  src="/assets/qa-quest/google-play-badge.png"
                  alt="Get it on Google Play"
                  className="h-[4.5rem] w-auto hover:opacity-80 transition-opacity -my-3"
                />
              </a>
            )}
          </div>
        </div>

        <div className="flex justify-center items-center lg:justify-end">
          <img
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            className="max-h-[640px] w-auto object-contain drop-shadow-[0_25px_60px_rgba(255,214,10,0.15)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;
