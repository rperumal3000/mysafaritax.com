import { lazy, Suspense, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { catalog } from './data';
import { contentTitles } from './lib/titles';
import { resolveRoute, type Route } from './lib/routes';
import { HomePage } from './pages/HomePage';
import { AccountPage, ContactPage, NotFoundPage, TeamPage } from './pages/OtherPages';
import { ServicePage } from './pages/ServicePage';
import { ServicesPage } from './pages/ServicesPage';

// Long legal text loads only when a content page is opened.
const ContentPage = lazy(() => import('./pages/ContentPage').then((m) => ({ default: m.ContentPage })));

function view(route: Route) {
  switch (route.page) {
    case 'home': return { title: 'Tax, Bookkeeping and Payroll Services', element: <HomePage /> };
    case 'services': return { title: 'Services', element: <ServicesPage /> };
    case 'team': return { title: 'Our Team', element: <TeamPage /> };
    case 'contact': return { title: 'Contact', element: <ContactPage /> };
    case 'account': return { title: 'Online accounts', element: <AccountPage /> };
    case 'content': return { title: contentTitles[route.slug], element: <ContentPage slug={route.slug} /> };
    case 'service': {
      const service = catalog.find((item) => item.slug === route.slug);
      if (service) return { title: service.name, element: <ServicePage key={service.slug} service={service} /> };
      break;
    }
  }
  return { title: 'Page not found', element: <NotFoundPage /> };
}

export function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  const { title, element } = view(resolveRoute(path));
  useEffect(() => { document.title = `${title} | MySafariTax`; }, [title]);
  return (
    <Layout path={path}>
      <Suspense fallback={<p role="status" style={{ padding: 24 }}>Loading…</p>}>{element}</Suspense>
    </Layout>
  );
}
