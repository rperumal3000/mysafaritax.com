import details from './content/service-details.json';
import { catalog } from './data';
import type { Service } from './lib/catalog';

export const shopCatalog: Service[] = catalog.map((service) => ({
  ...service,
  ...(details as Record<string, { subtitle: string; description: string; icon: string }>)[service.code],
}));
