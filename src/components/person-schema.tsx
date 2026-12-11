import { siteConfig } from '@/lib/site-config';

export const PersonSchema = () => {
  const { person, url, description } = siteConfig;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}/#person`,
    name: person.name,
    url,
    image: {
      '@type': 'ImageObject',
      url: `${url}${person.image}`,
      caption: person.imageAlt,
    },
    jobTitle: person.jobTitle,
    description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: person.locality,
      addressRegion: person.region,
      addressCountry: person.country,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: person.alumniOf,
    },
    knowsAbout: person.knowsAbout,
    sameAs: person.sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
