// Currency of the flight prices asked from the provider (SearchApi or SerpApi, Google Flights).
// Every price inside the server (offers, calendar, search_logs.min_price_brl, bookings.price_brl, the
// cache keys) is in this currency; the old column names still say "brl" because the site started in reais.
// The câmbio set in the admin is "1 unit of this currency = X Kz".
//
// Switch from BRL to EUR (Dec 2026): app_settings row `price_currency` = {currency: 'EUR', since: ISO}
// marks when the euro prices started. Rows and rates from before `since` were in reais:
// - a câmbio registered before `since` is ignored (it was per real), so prices are never converted at a
//   rate of the other currency; until a câmbio is set after `since`, purchases wait (no câmbio);
// - search_logs rows before `since` are left out of the calendar corrections and the price alerts.
// Without the row (or with another currency in it) there is no valid câmbio: nothing can be sold.
import { db, hasSupabase } from './supabase.mjs';

export const PRICE_CURRENCY = 'EUR';
export const CURRENCY_SETTING = 'price_currency';
const CACHE_MS = 60000;
let cache = null;

// ISO time from which prices are in PRICE_CURRENCY, or null when the switch was not recorded yet.
export async function currencySince(env, deps = {}, { fresh = false } = {}) {
  if (!hasSupabase(env)) return null;
  if (!fresh && cache && cache.until > Date.now()) return cache.value;
  const row = await db(env, deps.fetcher).one('app_settings', { select: 'value', key: `eq.${CURRENCY_SETTING}` }).catch(() => null);
  const since = row?.value?.currency === PRICE_CURRENCY && !Number.isNaN(Date.parse(row.value.since)) ? new Date(row.value.since).toISOString() : null;
  cache = { value: since, until: Date.now() + CACHE_MS };
  return since;
}
export const forgetCurrency = () => {
  cache = null;
};
// The later of two ISO times (a time window that must not reach back before the switch).
export const notBefore = (iso, since) => (since && since > iso ? since : iso);
