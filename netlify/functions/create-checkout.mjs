import catalog from '../../server/catalog.generated.mjs';
import { createCheckout } from '../../server/handlers.mjs';
import { safeHandler } from '../../server/safe-handler.mjs';
import { getStripe, siteUrl } from '../../server/services.mjs';

export default safeHandler('create-checkout', (req) => createCheckout(req, { stripe: getStripe(), catalog, baseUrl: siteUrl(req) }));
export const config = { path: '/api/create-checkout' };
