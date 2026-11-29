import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageSeo } from '../../lib/pageSeo';

const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
    }
    element.content = content;
};

export const RouteSeo = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const { title, canonicalUrl, properties, names, schema } = getPageSeo(pathname);
        document.title = title;
        Object.entries(properties).forEach(([key, value]) => setMeta('property', key, value));
        Object.entries(names).forEach(([key, value]) => setMeta('name', key, value));

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = canonicalUrl;

        let script = document.head.querySelector<HTMLScriptElement>('#seo-structured-data');
        if (!schema) {
            script?.remove();
            return;
        }
        if (!script) {
            script = document.createElement('script');
            script.id = 'seo-structured-data';
            script.type = 'application/ld+json';
            document.head.appendChild(script);
        }
        script.textContent = JSON.stringify(schema);
    }, [pathname]);

    return null;
};
