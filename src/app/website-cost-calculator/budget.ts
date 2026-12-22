// Use integer pence. Reject ambiguous pasted values instead of truncating them.
export function pence(value: string) {
  const raw = value.trim().replace(/^£\s*/, "");
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(raw)) return null;
  const [pounds, fraction = ""] = raw.replaceAll(",", "").split(".");
  const amount = Number(pounds) * 100 + Number(fraction.padEnd(2, "0"));
  return amount <= 999999999 ? amount : null;
}

export type Quote = { setup: string; monthly: string; hosting: string; annual: string };

export function budget(quote: Quote, years: number) {
  const setup = pence(quote.setup);
  const monthly = pence(quote.monthly);
  const hosting = pence(quote.hosting);
  const annual = pence(quote.annual);
  if (setup === null || monthly === null || hosting === null || annual === null) return null;
  const recurring = 12 * (monthly + hosting) + annual;
  return { first: setup + recurring, recurring, total: setup + recurring * years };
}

export function gbp(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency", currency: "GBP", minimumFractionDigits: amount % 100 ? 2 : 0,
  }).format(amount / 100);
}
