import heroData from '../data/hero.json';
import projectsData from '../data/projects.json';
import { nexusProject, sophiaProject, tamazightProject } from '../data/featuredWork';

export const SITE_URL = 'https://ziyadtber.netlify.app';
const PORTRAIT_IMAGE = `${SITE_URL}${heroData.profileImage}`;
const DEFAULT_DESCRIPTION = 'Ziyad Tber is a Full-Stack & AI Automation Engineer in Marrakech and a Full-Stack Engineer at King Call. Explore his software and applied AI projects.';

interface SeoData {
    title: string;
    description: string;
    projectImage?: string;
    noIndex?: boolean;
    schemaType?: 'ProfilePage' | 'CollectionPage' | 'CreativeWork';
}

const staticRoutes: Record<string, SeoData> = {
    '/': {
        title: `${heroData.name} | ${heroData.title}`,
        description: DEFAULT_DESCRIPTION,
        schemaType: 'ProfilePage',
    },
    '/works': {
        title: 'Software Engineering Projects | Ziyad Tber',
        description: 'Explore Ziyad Tber’s full-stack and AI automation work, including his WhatsApp AI Automation Platform and the team project Tamazight MultiLingo.',
        schemaType: 'CollectionPage',
    },
    '/works/nexus-inclusion': {
        title: 'Nexus Inclusion Case Study | Ziyad Tber',
        description: nexusProject.summary,
        projectImage: `${SITE_URL}${nexusProject.coverImage}`,
        schemaType: 'CreativeWork',
    },
    '/works/tamazight-multilingo': {
        title: 'Tamazight MultiLingo | Ziyad Tber',
        description: tamazightProject.summary,
        projectImage: `${SITE_URL}${tamazightProject.images[0].src}`,
        schemaType: 'CreativeWork',
    },
    '/works/sophia': {
        title: 'Sophia Reading Companion | Ziyad Tber',
        description: sophiaProject.summary,
        projectImage: `${SITE_URL}${sophiaProject.logo}`,
        schemaType: 'CreativeWork',
    },
};

const truncate = (value: string, maxLength = 160) => {
    if (value.length <= maxLength) return value;
    return `${value.slice(0, maxLength - 1).trimEnd()}…`;
};

export const publicPaths = [
    ...Object.keys(staticRoutes),
    ...projectsData.filter(({ slug }) => slug !== 'project-3').map(({ slug }) => `/works/${slug}`),
];

const getSeoData = (pathname: string): SeoData => {
    const staticData = staticRoutes[pathname];
    if (staticData) return staticData;

    const slug = pathname.startsWith('/works/') ? pathname.slice('/works/'.length) : '';
    const project = projectsData.find((item) => item.slug === slug && slug !== 'project-3');

    if (project) {
        return {
            title: `${project.title} | Ziyad Tber`,
            description: truncate(project.tagline || project.description),
            projectImage: `${SITE_URL}${project.coverImage}`,
            schemaType: 'CreativeWork',
        };
    }

    return {
        title: 'Page Not Found | Ziyad Tber',
        description: 'The requested page could not be found.',
        noIndex: true,
    };
};

const createSchema = (data: SeoData, canonicalUrl: string) => {
    const person = {
        '@type': 'Person',
        name: 'Ziyad Tber',
        url: `${SITE_URL}/`,
        image: PORTRAIT_IMAGE,
        jobTitle: heroData.title,
        worksFor: { '@type': 'Organization', name: heroData.employer },
        homeLocation: { '@type': 'Place', name: 'Marrakech, Morocco' },
        sameAs: ['https://github.com/ziyad455', 'https://www.linkedin.com/in/ziyad-tber/'],
    };

    if (data.schemaType === 'ProfilePage') {
        return {
            '@context': 'https://schema.org',
            '@graph': [
                { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: canonicalUrl, name: 'Ziyad Tber Portfolio' },
                { '@type': 'ProfilePage', '@id': `${SITE_URL}/#profile`, url: canonicalUrl, name: data.title, isPartOf: { '@id': `${SITE_URL}/#website` }, mainEntity: person },
            ],
        };
    }

    if (data.schemaType === 'CollectionPage') {
        return { '@context': 'https://schema.org', '@type': 'CollectionPage', url: canonicalUrl, name: data.title, description: data.description, author: person };
    }

    if (data.schemaType === 'CreativeWork') {
        return { '@context': 'https://schema.org', '@type': 'CreativeWork', url: canonicalUrl, name: data.title.replace(' | Ziyad Tber', ''), description: data.description, image: data.projectImage, author: person };
    }

    return null;
};

const shareImage = `${SITE_URL}/assets/social/portfolio-card-v1.jpg`;
const imageAlt = 'Ziyad Tber, Full-Stack & AI Automation Engineer, with a portrait on a charcoal background.';

export const getPageSeo = (pathname: string) => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const data = getSeoData(path);
    const canonicalUrl = `${SITE_URL}${path}`;
    const properties = {
        'og:type': 'website',
        'og:site_name': 'Ziyad Tber Portfolio',
        'og:locale': 'en_US',
        'og:title': data.title,
        'og:description': data.description,
        'og:url': canonicalUrl,
        'og:image': shareImage,
        'og:image:type': 'image/jpeg',
        'og:image:width': '1200',
        'og:image:height': '627',
        'og:image:alt': imageAlt,
    };
    const names = {
        description: data.description,
        robots: data.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
        'twitter:card': 'summary_large_image',
        'twitter:title': data.title,
        'twitter:description': data.description,
        'twitter:image': shareImage,
        'twitter:image:alt': imageAlt,
    };

    return { title: data.title, canonicalUrl, properties, names, schema: createSchema(data, canonicalUrl) };
};
