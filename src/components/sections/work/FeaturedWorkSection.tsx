import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionProvider } from '../../ui/SectionProvider';
import { WorkCard } from '../../cards/WorkCard';
import { doubtformProject, nexusProject, sophiaProject, tamazightProject, whatsappAutomationProject } from '../../../data/featuredWork';
import projectsData from '../../../data/projects.json';

const selectedWork = [nexusProject, whatsappAutomationProject, tamazightProject].map((project) => ({
    slug: project.slug,
    title: project.title,
    eyebrow: project.eyebrow,
    summary: project.summary,
    role: project.role,
    frameClassName: '',
    image: 'images' in project ? project.images[0] : { src: project.coverImage, alt: project.coverAlt },
}));

const workPageHighlights = [
    {
        slug: 'sophia',
        title: sophiaProject.title,
        eyebrow: sophiaProject.status,
        summary: sophiaProject.summary,
        role: sophiaProject.role,
        frameClassName: 'project-plate--sophia',
        image: { src: sophiaProject.logo, alt: 'Sophia reading companion artwork showing a reader above an open book' },
    },
    {
        slug: doubtformProject.slug,
        title: doubtformProject.title,
        eyebrow: doubtformProject.eyebrow,
        summary: doubtformProject.summary,
        role: doubtformProject.role,
        frameClassName: 'project-plate--doubtform',
        image: { src: doubtformProject.coverImage, alt: doubtformProject.coverAlt },
        externalUrl: doubtformProject.liveUrl,
    },
];

const otherProjects = projectsData.filter(({ slug }) => !['whatsapp-automation-platform', 'project-3'].includes(slug));

export const FeaturedWorkSection = ({ showArchive = false }: { showArchive?: boolean }) => {
    const Heading = showArchive ? 'h1' : 'h2';
    const projects = showArchive ? [...workPageHighlights, ...selectedWork] : selectedWork;

    return (
        <SectionProvider id="featured-work" paddingY="md" className="border-t border-line">
            <Heading className="section-heading mb-8 md:mb-12">Selected work</Heading>
            <div className="divide-y divide-line border-y border-line">
                {projects.map((project) => (
                    <article key={project.slug} className="grid items-center gap-6 py-7 md:grid-cols-2 md:gap-12 md:py-10">
                        <figure className={`project-plate ${project.frameClassName}`}>
                            <img src={project.image.src} alt={project.image.alt} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
                        </figure>
                        <div>
                            <p className="eyebrow mb-3">{project.eyebrow}</p>
                            <h3 className="font-brand text-4xl leading-none tracking-tight sm:text-5xl">{project.title}</h3>
                            <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
                            <p className="mt-3 text-sm leading-relaxed text-ink">{project.role}</p>
                            {'externalUrl' in project && typeof project.externalUrl === 'string' ? (
                                <a className="editorial-link mt-4" aria-label={`Visit ${project.title} store`} href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                                    Visit store <ArrowRight size={16} aria-hidden="true" />
                                </a>
                            ) : (
                                <Link className="editorial-link mt-4" aria-label={`View ${project.title} case study`} to={`/works/${project.slug}`}>
                                    View case study <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            {showArchive ? (
                <section className="mt-16" aria-labelledby="project-archive-title">
                    <h2 id="project-archive-title" className="section-heading mb-7">Project archive</h2>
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
