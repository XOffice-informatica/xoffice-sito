/* Convalida dell'ordine e calcolo dei totali. Prezzi e spese arrivano solo dal catalogo: il browser indica prodotti e quantità. */

const FIELD_MAX = 120;
const NOTES_MAX = 500;

const line = (v, max = FIELD_MAX) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const upper = (v) => line(v).replace(/\s/g, '').toUpperCase();

export function priceCart(cart, catalog) {
  if (!Array.isArray(cart) || cart.length === 0) return { error: 'Il carrello è vuoto.' };
  const { maxQty, shippingFlat, freeShippingFrom } = catalog.shop;
  const quantities = new Map();
  for (const item of cart) {
    const product = catalog.products.find((p) => p.id === item?.id);
    if (!product) return { error: 'Un prodotto nel carrello non è più disponibile.' };
    if (!Number.isInteger(item.q) || item.q < 1) return { error: 'Una quantità nel carrello non è valida.' };
    quantities.set(product, (quantities.get(product) || 0) + item.q);
  }
  const items = [];
  for (const [product, quantity] of quantities) {
    if (quantity > maxQty) return { error: `Si possono ordinare al massimo ${maxQty} pezzi per prodotto: per quantità maggiori contattaci.` };
    items.push({ id: product.id, name: product.name, brand: product.brand, quantity, unitAmount: product.price * 100 });
  }
  const subtotal = items.reduce((sum, i) => sum + i.unitAmount * i.quantity, 0);
  const shipping = subtotal >= freeShippingFrom * 100 ? 0 : shippingFlat * 100;
  return { items, subtotal, shipping, total: subtotal + shipping };
}

function readAddress(raw, prefix, errors) {
  const a = {
    address: line(raw?.address),
    zip: line(raw?.zip),
    city: line(raw?.city),
    province: upper(raw?.province),
  };
  if (a.address.length < 3) errors.push(`${prefix}: inserisci l'indirizzo.`);
  if (!/^\d{5}$/.test(a.zip)) errors.push(`${prefix}: il CAP deve avere 5 cifre.`);
  if (a.city.length < 2) errors.push(`${prefix}: inserisci la città.`);
  if (!/^[A-Z]{2}$/.test(a.province)) errors.push(`${prefix}: la provincia deve avere 2 lettere.`);
  return a;
}

export function validateCustomer(body) {
  const errors = [];
  const c = {
    type: body?.customerType === 'azienda' ? 'azienda' : 'privato',
    firstName: line(body?.firstName),
    lastName: line(body?.lastName),
    email: line(body?.email),
    phone: line(body?.phone),
    notes: typeof body?.notes === 'string' ? body.notes.trim().slice(0, NOTES_MAX) : '',
    company: line(body?.company),
    taxCode: upper(body?.taxCode),
    vatNumber: upper(body?.vatNumber),
    sdi: upper(body?.sdi),
    pec: line(body?.pec),
  };
  if (body?.country !== 'IT') errors.push('Il pagamento online è disponibile solo per le consegne in Italia.');
  if (!c.firstName) errors.push('Inserisci il nome.');
  if (!c.lastName) errors.push('Inserisci il cognome.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) errors.push("Inserisci un'email valida.");
  if (!/^\+?[0-9 ().-]{6,25}$/.test(c.phone)) errors.push('Inserisci un numero di telefono valido.');
  if (c.taxCode && !/^([A-Z0-9]{16}|\d{11})$/.test(c.taxCode)) errors.push('Il codice fiscale non è valido.');

  if (c.type === 'azienda') {
    if (!c.company) errors.push('Inserisci la ragione sociale.');
    if (!/^\d{11}$/.test(c.vatNumber)) errors.push('La partita IVA deve avere 11 cifre.');
    if (c.sdi && !/^[A-Z0-9]{7}$/.test(c.sdi)) errors.push('Il codice destinatario deve avere 7 caratteri.');
    if (c.pec && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.pec)) errors.push('La PEC non è valida.');
    if (!c.sdi && !c.pec) errors.push('Inserisci il codice destinatario oppure la PEC.');
  }

  c.shipping = readAddress(body?.shipping, 'Consegna', errors);
  c.billingSame = body?.billingSame !== false;
  c.billing = c.billingSame ? c.shipping : readAddress(body?.billing, 'Fatturazione', errors);

  if (body?.termsAccepted !== true) errors.push('Devi accettare i termini e condizioni.');
  if (body?.privacyAccepted !== true) errors.push("Devi confermare di aver letto l'informativa privacy.");
  return { customer: c, errors };
}

const addressLine = (a) => `${a.address}, ${a.zip} ${a.city} (${a.province})`;

/* Stripe limita ogni valore dei metadata a 500 caratteri: i campi sopra stanno entro questo limite. */
export function buildSessionParams(pricing, c, baseUrl, now = new Date()) {
  const metadata = {
    customer_type: c.type,
    first_name: c.firstName,
    last_name: c.lastName,
    phone: c.phone,
    shipping_address: addressLine(c.shipping),
    billing_address: addressLine(c.billing),
    terms_privacy_accepted_at: now.toISOString(),
  };
  if (c.notes) metadata.notes = c.notes;
  if (c.taxCode) metadata.tax_code = c.taxCode;
  if (c.type === 'azienda') {
    metadata.company = c.company;
    metadata.vat_number = c.vatNumber;
    if (c.sdi) metadata.sdi = c.sdi;
    if (c.pec) metadata.pec = c.pec;
  }
  return {
    mode: 'payment',
    locale: 'it',
    customer_email: c.email,
    line_items: pricing.items.map((i) => ({
      quantity: i.quantity,
      price_data: {
        currency: 'eur',
        unit_amount: i.unitAmount,
        product_data: { name: i.name, description: i.brand, metadata: { product_id: i.id } },
      },
    })),
    shipping_options: [{
      shipping_rate_data: {
        type: 'fixed_amount',
        display_name: 'Spedizione in Italia, a piano strada',
        fixed_amount: { amount: pricing.shipping, currency: 'eur' },
      },
    }],
    payment_intent_data: { receipt_email: c.email },
    metadata,
    success_url: `${baseUrl}/ordine-confermato.html?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/checkout.html?annullato=1`,
  };
}
