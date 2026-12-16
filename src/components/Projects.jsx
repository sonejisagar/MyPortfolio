import SectionTitle from "./SectionTitle";

function Projects({ projects }) {
  const liveApps = projects.filter((project) => project.playStore);
  const otherProjects = projects.filter((project) => !project.playStore);

  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-2">
        <SectionTitle
          eyebrow="Projects"
          title="Apps & Games on Google Play"
          description="Production Flutter and Android apps and games published on Google Play with real active users, sub-second latency, and scalable architectures."
        />
        <a
          href="https://play.google.com/store/apps/developer?id=Sagar+Soneji"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-8 inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-100 hover:border-emerald-500/60 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3.609 1.814L13.792 12 3.61 22.186a2.43 2.43 0 0 1-.61-1.636V3.45a2.43 2.43 0 0 1 .61-1.636zm11.602 11.602l2.368 2.369-12.012 6.94 9.644-9.309zm0-2.832L5.567 1.275l12.012 6.94-2.368 2.369zm1.419 1.416l3.208 1.854a1.624 1.624 0 0 1 0 2.292l-3.208 1.854-2.148-2.148 2.148-1.852z" />
          </svg>
          <span>All Apps on Play Store</span>
          <span>↗</span>
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {liveApps.map((project) => (
          <article
            key={project.title}
            className="glow-card group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-500/50 hover:shadow-card-hover dark:border-slate-700/80 dark:bg-slate-800 dark:hover:border-brand-400/40 dark:hover:shadow-card-hover-dark"
          >
            <div>
              {/* Top Header: Icon, Title & Downloads Badge */}
              <div className="flex items-start gap-3.5">
                {project.icon && (
                  <img
                    src={project.icon}
                    alt={`${project.title} icon`}
                    width="56"
                    height="56"
                    className="h-14 w-14 shrink-0 rounded-2xl border border-slate-200/80 object-cover shadow-sm transition-transform duration-300 group-hover:scale-105 dark:border-slate-700/80"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-300">
                        {project.title}
                      </h3>
                      {project.tagline && (
                        <p className="mt-1 text-xs font-medium text-brand-600 dark:text-brand-300">
                          {project.tagline}
                        </p>
                      )}
                      {/* Downloads & Rating Badges */}
                      {(project.downloads || project.rating) && (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {project.downloads && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 shadow-sm dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300">
                              <span className="h-2 w-2 rounded-full bg-emerald-500 live-pulse-dot" />
                              <span>{project.downloads} Downloads</span>
                            </span>
                          )}
                          {project.rating && (
                            <span
                              className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 shadow-sm dark:border-amber-400/30 dark:bg-amber-950/50 dark:text-amber-300"
                              title={`Rated ${project.rating} out of 5 on Google Play`}
                            >
                              <span aria-hidden="true">★</span>
                              <span>{project.rating}</span>
                              {project.reviews && (
                                <span className="font-medium opacity-75">({project.reviews} reviews)</span>
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              {/* Tech Stack Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700 transition hover:border-brand-400 dark:border-slate-700 dark:bg-slate-700/50 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Highlights List */}
              <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Play Store Link Button */}
            {project.playStore && (
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-700/60">
                <a
                  href={project.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-emerald-glow"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a2.43 2.43 0 0 1-.61-1.636V3.45a2.43 2.43 0 0 1 .61-1.636zm11.602 11.602l2.368 2.369-12.012 6.94 9.644-9.309zm0-2.832L5.567 1.275l12.012 6.94-2.368 2.369zm1.419 1.416l3.208 1.854a1.624 1.624 0 0 1 0 2.292l-3.208 1.854-2.148-2.148 2.148-1.852z" />
                  </svg>
                  <span>Get on Google Play</span>
                </a>
              </div>
            )}
          </article>
        ))}
      </div>

      {otherProjects.length > 0 && (
        <>
          <h3 className="mb-4 mt-14 text-lg font-bold text-slate-900 dark:text-slate-100">
            Earlier projects
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <article
                key={project.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800"
              >
                <h4 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {project.title}
                </h4>
                {project.tagline && (
                  <p className="mt-1 text-xs font-medium text-brand-600 dark:text-brand-300">{project.tagline}</p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-700/50 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Projects;
