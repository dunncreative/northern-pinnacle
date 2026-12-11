// Thin re-export so v1 scripts keep working. Edit js/site-data.js instead.
import { site } from './site-data.js';
export const config = { ...site, contactEmail: site.contact.email, contactPhone: site.contact.phone };
