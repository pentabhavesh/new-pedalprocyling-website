import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import site from '../data/site';
import { getPageSeo, renderHeadHtml } from '../../../shared/seo.js';

// Updates <head> on client-side navigation. Works with tags the Node server already injected.
export default function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getPageSeo(site, pathname, window.location.origin);
    const tmp = document.createElement('div');
    tmp.innerHTML = renderHeadHtml(seo, site);
    document.title = seo.title;
    tmp.querySelectorAll('meta,link[rel="canonical"]').forEach((n) => {
      const sel = n.getAttribute('name') ? `meta[name="${n.getAttribute('name')}"]` : n.getAttribute('property') ? `meta[property="${n.getAttribute('property')}"]` : 'link[rel="canonical"]';
      const existing = document.head.querySelector(sel);
      if (existing) existing.replaceWith(n); else document.head.appendChild(n);
    });
    document.head.querySelectorAll('script[data-seo-ld]').forEach((n) => n.remove());
    tmp.querySelectorAll('script[data-seo-ld]').forEach((n) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-seo-ld', '');
      s.textContent = n.textContent;
      document.head.appendChild(s);
    });
  }, [pathname]);
  return null;
}
