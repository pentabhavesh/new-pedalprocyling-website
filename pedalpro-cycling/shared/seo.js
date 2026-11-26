// Shared by the Node server (server-side <head> injection for crawlers)
// and by the React app (client-side navigation). Pure functions, no dependencies.

export const ROUTE_LIST = (site) => [
  { path: '/', kind: 'home' },
  ...site.cycles.map((c) => ({ path: c.path, kind: 'cycle', id: c.id })),
  { path: site.coaching.path, kind: 'coaching' },
];

export const normalizePath = (p = '/') => {
  const clean = p.split('?')[0].split('#')[0];
  return clean.length > 1 ? clean.replace(/\/+$/, '') : '/';
};

const fill = (text, vars) => text.replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] ?? ''));

export const resolveFaqs = (faqs, vars = {}) => faqs.map((f) => ({ q: fill(f.q, vars), a: fill(f.a, vars) }));

const minPrice = (site) => Math.min(...site.cycles.map((c) => c.price1));
const maxPrice = (site) => Math.max(...site.cycles.map((c) => c.price2));

const uniq = (arr) => [...new Set(arr)];

function businessSchema(site, origin) {
  const b = site.business;
  return {
    '@context': 'https://schema.org',
    '@type': ['BicycleStore', 'LocalBusiness'],
    '@id': `${origin}/#business`,
    name: b.name,
    alternateName: ['Pedal Pro Cycling', 'PedalPro Cycling Worli'],
    description: b.tagline,
    url: origin,
    logo: `${origin}/images/logo.jpg`,
    image: [`${origin}/og-image.jpg`],
    telephone: b.phone,
    email: b.email,
    priceRange: `₹${minPrice(site)}–₹${maxPrice(site)}`,
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI',
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.address.street,
      addressLocality: b.address.locality,
      addressRegion: b.address.region,
      postalCode: b.address.postalCode,
      addressCountry: b.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.latitude, longitude: b.geo.longitude },
    hasMap: b.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: b.hours.opens,
        closes: b.hours.closes,
      },
    ],
    areaServed: site.nearby.map((n) => ({ '@type': 'Place', name: `${n}, Mumbai` })),
    sameAs: [b.instagram],
    makesOffer: site.cycles.map((c) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: `${c.name} rental`, url: origin + c.path },
      priceCurrency: 'INR',
      price: c.price1,
    })),
  };
}

const offer = (origin, path, name, price, hours) => ({
  '@type': 'Offer',
  name: `${name} - ${hours} hour${hours > 1 ? 's' : ''}`,
  price,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  url: origin + path,
});

const breadcrumb = (origin, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: origin + it.path,
  })),
});

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

/**
 * Build everything needed for <head> for a given URL path.
 * Returns { found, title, description, keywords, canonical, image, noindex, jsonLd[], h1, bodyHtml }
 */
export function getPageSeo(site, rawPath, origin) {
  const path = normalizePath(rawPath);
  const b = site.business;
  const hours = b.hours.display;
  const image = `${origin}/og-image.jpg`;
  const base = { image, canonical: origin + path, noindex: false, found: true };
  const biz = businessSchema(site, origin);

  if (path === '/') {
    const faqs = resolveFaqs(site.home.faqs, { hours });
    return {
      ...base,
      title: `Cycle on Rent at Worli Seaface, Mumbai | ${b.name}`,
      description: `Rent gear, non-gear & electric cycles at Worli Promenade, Mumbai from ₹${minPrice(site)}/hr. Helmet & lock included. Cycling coaching too. Book on WhatsApp!`,
      keywords: uniq(site.keywords).join(', '),
      h1: site.home.h1,
      jsonLd: [
        biz,
        { '@context': 'https://schema.org', '@type': 'WebSite', name: b.name, url: origin, inLanguage: 'en-IN' },
        faqSchema(faqs),
      ],
      links: ROUTE_LIST(site),
    };
  }

  const cycle = site.cycles.find((c) => c.path === path);
  if (cycle) {
    const faqs = resolveFaqs(cycle.faqs, { price1: cycle.price1, price2: cycle.price2, hours });
    return {
      ...base,
      title: `${cycle.name} on Rent Worli Seaface – ₹${cycle.price1}/hr | PedalPro`,
      description: `${cycle.name} rental at Worli Promenade, Mumbai: ₹${cycle.price1}/1 hr, ₹${cycle.price2}/2 hrs. Helmet & lock included. Book via WhatsApp.`,
      keywords: uniq([...cycle.keywords, ...site.keywords]).join(', '),
      h1: cycle.h1,
      jsonLd: [
        biz,
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${cycle.name} Rental at Worli Seaface`,
          serviceType: 'Bicycle rental',
          description: cycle.description,
          provider: { '@id': `${origin}/#business` },
          areaServed: { '@type': 'Place', name: 'Worli Seaface, Mumbai' },
          offers: [offer(origin, cycle.path, cycle.name, cycle.price1, 1), offer(origin, cycle.path, cycle.name, cycle.price2, 2)],
        },
        breadcrumb(origin, [{ name: 'Home', path: '/' }, { name: cycle.name + ' Rental', path: cycle.path }]),
        faqSchema(faqs),
      ],
      links: ROUTE_LIST(site),
    };
  }

  if (path === site.coaching.path) {
    const c = site.coaching;
    const faqs = resolveFaqs(c.faqs, { hours });
    return {
      ...base,
      title: `Cycling Coaching in Mumbai – Learn Cycling at Worli | PedalPro`,
      description: `Learn cycling with a personal coach at Worli Promenade, Mumbai. Beginner, kids & adult classes. Call or WhatsApp the coach to book.`,
      keywords: uniq([...c.keywords, ...site.keywords]).join(', '),
      h1: c.h1,
      jsonLd: [
        biz,
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Cycling Coaching at Worli Seaface, Mumbai',
          serviceType: 'Cycling lessons and coaching',
          description: c.intro,
          provider: { '@id': `${origin}/#business` },
          areaServed: { '@type': 'Place', name: 'Worli, Mumbai' },
          availableChannel: { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: c.coach.phone, contactType: 'customer service' } },
        },
        breadcrumb(origin, [{ name: 'Home', path: '/' }, { name: 'Cycling Coaching', path: c.path }]),
        faqSchema(faqs),
      ],
      links: ROUTE_LIST(site),
    };
  }

  return {
    ...base,
    found: false,
    noindex: true,
    title: `Page not found | ${b.name}`,
    description: 'The page you are looking for does not exist. Explore cycle rentals and cycling coaching at Worli Seaface, Mumbai.',
    keywords: '',
    h1: 'Page not found',
    jsonLd: [],
    links: ROUTE_LIST(site),
  };
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** HTML string for <head> (used by Node server). Marked with data-seo so the client can update the same nodes. */
export function renderHeadHtml(seo, site) {
  const b = site.business;
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    seo.keywords ? `<meta name="keywords" content="${esc(seo.keywords)}" />` : '',
    `<meta name="robots" content="${seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" />`,
    `<meta name="author" content="${esc(b.name)}" />`,
    `<meta name="geo.region" content="IN-MH" />`,
    `<meta name="geo.placename" content="Worli, Mumbai" />`,
    `<meta name="geo.position" content="${b.geo.latitude};${b.geo.longitude}" />`,
    `<meta name="ICBM" content="${b.geo.latitude}, ${b.geo.longitude}" />`,
    `<link rel="canonical" href="${esc(seo.canonical)}" />`,
    `<meta property="og:site_name" content="${esc(b.name)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${esc(seo.canonical)}" />`,
    `<meta property="og:image" content="${esc(seo.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(seo.image)}" />`,
    ...seo.jsonLd.map((j) => `<script type="application/ld+json" data-seo-ld>${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}

/** Plain HTML shown to crawlers / no-JS visitors inside #root (React replaces it on load). */
export function renderBodyFallback(seo, site) {
  const b = site.business;
  const nav = seo.links
    .map((r) => {
      const label = r.kind === 'home' ? 'Home' : r.kind === 'coaching' ? site.coaching.name : site.cycles.find((c) => c.id === r.id).name + ' Rental';
      return `<li><a href="${r.path}">${esc(label)}</a></li>`;
    })
    .join('');
  const rates = site.cycles
    .map((c) => `<li>${esc(c.name)}: ₹${c.price1} / 1 hour, ₹${c.price2} / 2 hours</li>`)
    .join('');
  return `<main style="font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 16px;color:#e2e8f0">
      <h1>${esc(seo.h1)}</h1>
      <p>${esc(seo.description)}</p>
      <h2>Cycle rental rates at Worli Seaface</h2><ul>${rates}</ul>
      <p>${esc(b.name)} - ${esc(b.address.street)}, ${esc(b.address.locality)}. Open ${esc(b.hours.display)}. Call <a href="tel:${b.phone}">${esc(b.phoneDisplay)}</a>.</p>
      <nav><ul>${nav}</ul></nav>
    </main>`;
}
