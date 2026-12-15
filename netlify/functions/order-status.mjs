import { orderStatus } from '../../server/handlers.mjs';
import { safeHandler } from '../../server/safe-handler.mjs';
import { getStripe } from '../../server/services.mjs';

export default safeHandler('order-status', (req) => orderStatus(req, { stripe: getStripe() }));
export const config = { path: '/api/order-status' };
