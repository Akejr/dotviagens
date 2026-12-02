// Prices agreed for one exact trip (server/special-fares.mjs sends them in /api/rate as `special`).
// Same rule as the server, which is the one that charges: the fixed price, or the real cost (price x
// câmbio, before the DOT fee) + extraKz when the cost is higher. Fares end by themselves after `until`.
import { toKz } from './flight-model.js';

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Luanda' }).format(new Date());
const flights = leg => (leg?.segments || []).map(segment => String(segment.number || '').trim());
const same = (a, b) => Array.isArray(b) && a.length === b.length && a.every((value, index) => value === b[index]);

// trip: {query, outbound, inbound?}; inbound undefined matches on the outbound only (outbound list).
export function specialKz(fares, trip, amount, rate) {
  const { query, outbound, inbound } = trip;
  if (!Array.isArray(fares) || !fares.length || !query || !outbound || !(rate > 0)) return null;
  const key = `${query.passengers}-${query.children || 0}`;
  const fare = fares.find(f => today() <= f.until
    && query.origin === f.origin && query.destination === f.destination
    && query.departureDate === f.departureDate && (query.returnDate || null) === f.returnDate
    && (query.cabin || 'economy') === f.cabin && Object.hasOwn(f.prices || {}, key)
    && same(flights(outbound), f.outbound) && (inbound === undefined || same(flights(inbound), f.inbound)));
  if (!fare) return null;
  const cost = toKz(amount, rate);
  return cost > fare.prices[key] ? cost + fare.extraKz : fare.prices[key];
}
