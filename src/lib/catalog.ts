export type Category = 'individual' | 'business';

export interface Service {
  code: string;
  slug: string;
  name: string;
  category: Category;
  /** null until the price is confirmed. */
  priceUsd: number | null;
  unit: string | null;
  description: string;
  subtitle?: string;
  icon?: string;
}

export function filterServices(services: Service[], query: string, category: Category | 'all'): Service[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return services.filter((service) => {
    if (category !== 'all' && service.category !== category) return false;
    const text = `${service.name} ${service.subtitle ?? ''} ${service.description}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function formatPrice(service: Pick<Service, 'priceUsd' | 'unit'>): string {
  if (service.priceUsd === null) return 'Contact us for pricing';
  const amount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: Number.isInteger(service.priceUsd) ? 0 : 2,
    minimumFractionDigits: Number.isInteger(service.priceUsd) ? 0 : 2,
  }).format(service.priceUsd);
  return service.unit ? `${amount} ${service.unit}` : amount;
}

export function requestLink(email: string, serviceName: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(`Service request: ${serviceName}`)}`;
}
