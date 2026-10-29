import { ExternalLink } from 'lucide-react';
import type { DoubtformFeaturedProject } from '../../data/featuredWork';

export const DoubtformFeaturedCard = ({ project }: { project: DoubtformFeaturedProject }) => (
    <article
        className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-primary/15 bg-white/85 p-5 backdrop-blur-sm dark:bg-bg-secondary-dark sm:p-7 lg:p-8"
        data-aos="fade-up"
        data-aos-delay="100"
        data-aos-duration="700"
        data-aos-once="true"
    >
        <div className="grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <img
                src={project.coverImage}
                alt={project.coverAlt}
                className="aspect-[16/10] h-full w-full rounded-xl object-cover object-top"
                loading="lazy"
            />

            <div className="px-1 pb-2 md:py-3 md:pr-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary dark:text-primary-light">
                    {project.eyebrow}
                </p>
                <h3 className="mb-3 font-brand text-3xl leading-tight text-neutral-900 dark:text-white sm:text-4xl">
                    {project.title}
                </h3>
                <p className="mb-5 text-sm leading-6 text-neutral-600 dark:text-neutral-300 sm:text-base sm:leading-7">
                    {project.summary}
                </p>

                <ul className="mb-6 flex flex-wrap gap-1.5" aria-label="Doubtform technologies">
                    {project.technologies.map((tech) => (
                        <li
                            key={tech}
                            className="rounded-full border border-primary/10 bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary-dark dark:bg-primary/15 dark:text-primary-light"
                        >
                            {tech}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                        <ExternalLink size={15} aria-hidden="true" /> Visit Store
                    </a>
                </div>
            </div>
        </div>
    </article>
);
