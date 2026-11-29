import { lazy, Suspense, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { NAVIGATED } from './components/Link';
import { catalog } from './data';
import { contentTitles } from './lib/titles';
import { resolveRoute, type Route } from './lib/routes';
import { HomePage } from './pages/HomePage';
import { AccountPage, NotFoundPage } from './pages/NoticePages';

// The Shop and long legal text load only when opened, keeping the first screen light.
const loadShop = () => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage }));
const ShopPage = lazy(loadShop);
const ContentPage = lazy(() => import('./pages/ContentPage').then((m) => ({ default: m.ContentPage })));

function view(route: Route, hash: string, visit: number) {
  switch (route.page) {
    case 'home': return { title: 'Tax, Bookkeeping and Payroll Services', element: <HomePage /> };
    case 'account': return { title: 'Online accounts', element: <AccountPage /> };
    case 'content': return { title: contentTitles[route.slug], element: <ContentPage slug={route.slug} /> };
    case 'shop': {
      const service = catalog.find((item) => item.slug === route.service);
      if (route.service && !service) break;
      // A new visit resets the filters so that the linked service or category is shown.
      return { title: service?.name ?? 'Shop', element: <ShopPage key={visit} selected={service?.slug} hash={hash} /> };
    }
  }
  return { title: 'Page not found', element: <NotFoundPage /> };
}

const readLocation = (visit: number, pushed: boolean) => ({ path: window.location.pathname, hash: window.location.hash, visit, pushed });

/** Scrolls to the linked section or service once its page has loaded; otherwise new pages start at the top. */
function ScrollToTarget({ location }: { location: ReturnType<typeof readLocation> }) {
  useEffect(() => {
    const route = resolveRoute(location.path);
    const id = location.hash.slice(1)
      || (route.page === 'home' ? route.section : route.page === 'shop' ? route.service : undefined);
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else if (location.pushed) window.scrollTo(0, 0);
  }, [location]);
  return null;
}

export function App() {
  const [location, setLocation] = useState(() => readLocation(0, false));
  useEffect(() => {
    const pushed = () => setLocation((last) => readLocation(last.visit + 1, true));
    const popped = () => setLocation((last) => readLocation(last.visit + 1, false));
    window.addEventListener(NAVIGATED, pushed);
    window.addEventListener('popstate', popped);
    return () => {
      window.removeEventListener(NAVIGATED, pushed);
      window.removeEventListener('popstate', popped);
    };
  }, []);
  const route = resolveRoute(location.path);
  const { title, element } = view(route, location.hash, location.visit);
  useEffect(() => { document.title = `${title} | MySafariTax`; }, [title]);

  return (
    <Layout path={location.path}>
      <Suspense fallback={<p role="status" style={{ padding: 24, minHeight: '100vh' }}>Loading…</p>}>
        {element}
        <ScrollToTarget location={location} />
      </Suspense>
    </Layout>
  );
}
