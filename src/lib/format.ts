const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
export const formatINR = (n: number): string => inr.format(n || 0);

export const formatDate = (d: string | Date): string =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(d));

export const FREE_SHIPPING_THRESHOLD = 499;
export const FLAT_SHIPPING = 49;
export const GST_RATE = 0.05;

export const getErrorMessage = (e: unknown, fallback = 'Something went wrong'): string => {
  const err = e as { response?: { data?: { message?: string; errors?: { message: string }[] } }; message?: string };
  return err?.response?.data?.errors?.[0]?.message || err?.response?.data?.message || err?.message || fallback;
};

/** Fallback artwork used when a product/category has no usable image */
export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='#efe7d6'/><g transform='translate(200 200) scale(3)'><path d='M0-30c-18 9-24 27-15 45 5 9 12 13 15 15 3-2 10-6 15-15 9-18 3-36-15-45z' fill='#c8902e' opacity='.85'/><path d='M0-22V28M0-8l-10-7M0 6l12-9' stroke='#1f4d3a' stroke-width='3' stroke-linecap='round' fill='none'/></g></svg>`);

/** "250" + "grams" -> "250 g"; "500ml" + "ml" -> "500 ml" */
export const formatWeight = (weight?: string, unit?: string): string => {
  if (!weight) return '';
  if (/[a-zA-Z]\s*$/.test(weight)) return weight.replace(/(\d)([a-zA-Z])/, '$1 $2');
  const u = (unit || '').toLowerCase();
  const short = u.startsWith('gram') ? 'g' : u.startsWith('kilo') ? 'kg' : u.startsWith('milli') ? 'ml' : u.startsWith('lit') ? 'L' : u;
  return `${weight} ${short}`.trim();
};
