/* Email inviate quando Stripe conferma il pagamento: dettaglio a XOffice e conferma d'ordine al cliente. */
const eur = (cents) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', useGrouping: true }).format(cents / 100);

function itemLines(session) {
  return session.line_items.data.map((l) => `${l.quantity} x ${l.description} - ${eur(l.amount_total)}`);
}

function totals(session) {
  return [
    `Spedizione: ${session.total_details?.amount_shipping ? eur(session.total_details.amount_shipping) : 'gratuita'}`,
    `Totale pagato (IVA inclusa): ${eur(session.amount_total)}`,
  ];
}

export function composeOrderEmails(session, { to, from }) {
  const m = session.metadata || {};
  const email = session.customer_details?.email || session.customer_email;
  const ref = session.id.slice(-10);
  const name = `${m.first_name || ''} ${m.last_name || ''}`.trim();
  const invoice = m.customer_type === 'azienda'
    ? [`Ragione sociale: ${m.company}`, `Partita IVA: ${m.vat_number}`, `Codice destinatario: ${m.sdi || '-'}`, `PEC: ${m.pec || '-'}`, `Codice fiscale: ${m.tax_code || '-'}`]
    : ['Cliente privato', `Codice fiscale: ${m.tax_code || '-'}`];

  const toXOffice = {
    from,
    to,
    replyTo: email,
    subject: `Nuovo ordine pagato ${ref} - ${name}`,
    text: [
      `Ordine pagato su Stripe (sessione ${session.id}).`, '',
      ...itemLines(session), ...totals(session), '',
      'CLIENTE', name, email, m.phone || '', '',
      'CONSEGNA', m.shipping_address || '', `Note: ${m.notes || '-'}`, '',
      'FATTURAZIONE', ...invoice, m.billing_address || '', '',
      `Termini e privacy accettati il: ${m.terms_privacy_accepted_at || '-'}`,
    ].join('\n'),
  };

  const toCustomer = {
    from,
    to: email,
    replyTo: to,
    subject: `XOffice: conferma del tuo ordine ${ref}`,
    text: [
      `Gentile ${name},`, '',
      'abbiamo ricevuto il pagamento del tuo ordine. Ti contatteremo per confermare disponibilità e tempi di consegna.', '',
      ...itemLines(session), ...totals(session), '',
      `Consegna a piano strada: ${m.shipping_address || ''}`, '',
      'Termini e condizioni: https://www.xoffice.it/termini.html',
      'Diritto di recesso e resi: https://www.xoffice.it/resi.html', '',
      'XOffice', 'Via Baldovinetti 101, 00142 Roma', '+39 06 5078 0120',
    ].join('\n'),
  };
  return [toXOffice, toCustomer];
}
