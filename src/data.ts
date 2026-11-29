import site from './content/site.json';
import services from './content/services.json';
import type { Service } from './lib/catalog';

export const { contact, heroSlides, team } = site;
export const catalog = services as Service[];
export const telLink = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;
export const whatsappLink = `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`;
