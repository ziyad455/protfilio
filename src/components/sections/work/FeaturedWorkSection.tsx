import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionProvider } from '../../ui/SectionProvider';
import { WorkCard } from '../../cards/WorkCard';
import { doubtformProject, nexusProject, sophiaProject, tamazightProject, whatsappAutomationProject } from '../../../data/featuredWork';
import projectsData from '../../../data/projects.json';

const selectedWork = [nexusProject, whatsappAutomationProject, tamazightProject];
const archive = [
    { title: sophiaProject.title, slug: 'sophia', summary: 'A private reading companion for highlights, notes, and reflection.' },
    { title: doubtformProject.title, slug: doubtformProject.slug, summary: 'An independent storefront for designs about philosophy, art, and technology.', external: doubtformProject.liveUrl },
];
const otherProjects = projectsData.filter(({ slug }) => !['whatsapp-automation-platform', 'project-3'].includes(slug));

export const FeaturedWorkSection = ({ showArchive = false }: { showArchive?: boolean }) => {
    const Heading = showArchive ? 'h1' : 'h2';

    return (
        <SectionProvider id="featured-work" paddingY="md" className="border-t border-line">
            <Heading className="section-heading mb-8 md:mb-12">Selected work</Heading>
            <div className="divide-y divide-line border-y border-line">
                {selectedWork.map((project) => {
                    const image = 'images' in project ? project.images[0] : { src: project.coverImage, alt: project.coverAlt };

                    return (
                        <article key={project.slug} className="grid items-center gap-6 py-7 md:grid-cols-2 md:gap-12 md:py-10">
                            <figure className="project-plate overflow-hidden">
                                <img src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-contain" />
                            </figure>
                            <div>
                                <p className="eyebrow mb-3">{project.eyebrow}</p>
                                <h3 className="font-brand text-4xl leading-none tracking-tight sm:text-5xl">{project.title}</h3>
                                <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
                                <p className="mt-3 text-sm leading-relaxed text-ink">{project.role}</p>
                                <Link className="editorial-link mt-4" aria-label={`View ${project.title} case study`} to={`/works/${project.slug}`}>
                                    View case study <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            </div>
                        </article>
                    );
                })}
            </div>

            {showArchive ? (
                <section className="mt-16" aria-labelledby="project-archive-title">
                    <h2 id="project-archive-title" className="section-heading mb-7">Project archive</h2>
                    <ul className="mb-10 divide-y divide-line border-y border-line">
                        {archive.map((project) => (
                            <li key={project.slug} className="grid gap-x-8 py-4 sm:grid-cols-[minmax(9rem,1fr)_3fr] sm:items-center">
                                {project.external ? (
                                    <a className="editorial-link" href={project.external} target="_blank" rel="noopener noreferrer">{project.title}</a>
                                ) : (
                                    <Link className="editorial-link" to={`/works/${project.slug}`}>{project.title}</Link>
                                )}
                                <p className="text-sm text-muted">{project.summary}</p>
                            </li>
                        ))}
                    </ul>
                    <div className="grid gap-6 md:grid-cols-2">
                        {otherProjects.map((project, index) => (
                            <WorkCard key={project.slug} name={project.title} description={project.tagline}
                                image={project.coverImage} url={`/works/${project.slug}`} tags={project.techStack}
                                layout="grid" index={index} githubUrl={project.githubUrl} liveUrl={project.liveUrl}
                                liveUrlLabel={'liveUrlLabel' in project ? project.liveUrlLabel : undefined} />
                        ))}
                    </div>
                </section>
            ) : (
                <Link className="editorial-link mt-6" to="/works">Browse the project archive <ArrowRight size={16} aria-hidden="true" /></Link>
            )}
        </SectionProvider>
    );
};
