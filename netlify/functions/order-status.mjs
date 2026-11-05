import { orderStatus } from '../../server/handlers.mjs';
import { getStripe } from '../../server/services.mjs';

export default (req) => orderStatus(req, { stripe: getStripe() });
export const config = { path: '/api/order-status' };
