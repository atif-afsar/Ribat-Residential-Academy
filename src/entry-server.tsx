import { StrictMode } from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { LANDING_PAGES } from './seo/landingPages';
import { LandingPage, landingHead } from './seo/LandingPage';

/** Build-time render of the home page: crawlers see the full content. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

/** Keyword landing pages: static HTML (no client JS) + their <head> tags. */
export function renderLandings() {
  return LANDING_PAGES.map((page) => ({
    slug: page.slug,
    head: landingHead(page),
    html: renderToStaticMarkup(<LandingPage page={page} />),
  }));
}
