import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SectionProvider } from '../../ui/SectionProvider';
import aboutData from '../../../data/about.json';

export const AboutSection = () => (
    <SectionProvider id="about" paddingY="md" className="border-t border-line">
        <div className="grid gap-9 md:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div>
                <h2 className="section-heading">{aboutData.title}</h2>
                <p className="mt-5 max-w-[58ch] leading-relaxed text-muted">{aboutData.content}</p>
                <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">{aboutData.experience}</p>
                <Link className="editorial-link mt-4" to="/works/nexus-inclusion">Nexus Inclusion case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <div>
                <h3 className="eyebrow mb-4">Engineering practice</h3>
                <dl className="grid grid-cols-2 gap-x-5">
                    {aboutData.domains.map(({ name, tools }) => (
                        <div key={name} className="border-t border-line py-4">
                            <dt className="font-medium text-ink">{name}</dt>
                            <dd className="mt-1 text-sm leading-relaxed text-muted">{tools}</dd>
                        </div>
                    ))}
                </dl>
                <p className="personal-note mt-5 max-w-[50ch] border-t border-line pt-5 font-brand text-2xl leading-snug text-ink">{aboutData.outsideWork}</p>
            </div>
        </div>
    </SectionProvider>
);
