import { stripeWebhook } from '../../server/handlers.mjs';
import { getStripe, mailSettings } from '../../server/services.mjs';

export default (req) => stripeWebhook(req, {
  stripe: getStripe(),
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  ...mailSettings(),
});
export const config = { path: '/api/stripe-webhook' };
