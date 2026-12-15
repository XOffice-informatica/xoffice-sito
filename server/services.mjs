/* Collegamento ai servizi reali tramite variabili d'ambiente. */
import Stripe from 'stripe';
import nodemailer from 'nodemailer';

function required(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Variabile d'ambiente mancante: ${name}`);
  return v;
}

export const getStripe = () => new Stripe(required('STRIPE_SECRET_KEY'));
export const siteUrl = (req) => (process.env.SITE_URL || new URL(req.url).origin).replace(/\/$/, '');

export function mailSettings() {
  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: required('SMTP_HOST'),
    port,
    secure: port === 465,
    auth: { user: required('SMTP_USER'), pass: required('SMTP_PASS') },
  });
  return {
    sendMail: (mail) => transport.sendMail(mail),
    emailTo: process.env.ORDER_EMAIL_TO || 'commerciale@xoffice.it',
    emailFrom: required('ORDER_EMAIL_FROM'),
  };
}
