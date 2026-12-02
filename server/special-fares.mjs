// Special prices agreed by the DOT team for one exact trip (same route, dates, class, travellers and
// flights). The site shows and charges `fixedKz`; if the real cost (provider price x câmbio, before
// the DOT fee) ever goes above it, the price becomes the real cost + `extraKz`. A fare disappears by
// itself after `until` (Luanda date): no code change needed to end it.
// /api/rate sends the active fares to the browser (public/special-fares.js applies the same rule).
// Self-contained (no import of rates.mjs, which imports this file for /api/rate).
const luandaToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Luanda' }).format(new Date());
// Same rounding as rates.mjs toKz: price x câmbio, rounded up to the kwanza.
const toKz = (amount, rate) => Number((BigInt(Math.round(Number(amount) * 100)) * BigInt(Math.round(Number(rate) * 10000)) + 999999n) / 1000000n);

export const SPECIAL_FARES = [
  {
    // Delfina Dembi, booking DOT-261130-00011 cancelled on 1 Dec 2026; the team quoted her this price.
    id: 'eze-nbj-2026-12-10',
    origin: 'EZE',
    destination: 'NBJ',
    departureDate: '2026-12-10',
    returnDate: '2027-01-09',
    cabin: 'economy',
    outbound: ['ET 507', 'ET 507', 'ET 851'],
    inbound: ['ET 850', 'ET 506', 'ET 506'],
    // Travellers "adults-children": 1 adult + 1 child (what she searched), and 1 adult alone with the
    // same margin (5 278 325 x 2 162 € / 3 586 €, the real prices of 1 Dec 2026).
    prices: { '1-1': 5278325, '1-0': 3182303 },
    extraKz: 70000,
    until: '2026-12-10',
  },
];

export const activeFares = (today = luandaToday()) => SPECIAL_FARES.filter(fare => today <= fare.until);

const flights = leg => (leg?.segments || []).map(segment => String(segment.number || '').trim());
const same = (a, b) => a.length === b.length && a.every((value, index) => value === b[index]);

// The fare of a trip: query (origin, destination, dates, passengers, children, cabin), outbound offer
// and, in a round trip, the return offer (null to match on the outbound only, as the results list does).
export function fareFor({ query, outbound, inbound = undefined }, today = luandaToday()) {
  if (!query || !outbound) return null;
  return activeFares(today).find(fare => query.origin === fare.origin
    && query.destination === fare.destination
    && query.departureDate === fare.departureDate
    && (query.returnDate || null) === fare.returnDate
    && (query.cabin || 'economy') === fare.cabin
    && Object.hasOwn(fare.prices, `${query.passengers}-${query.children || 0}`)
    && same(flights(outbound), fare.outbound)
    && (inbound === undefined || same(flights(inbound), fare.inbound))) || null;
}

// Price in kwanzas of a trip with a special fare: the fixed price, or the real cost + extraKz when the
// cost is higher. `amount` is the provider price of the whole trip; null without a special fare.
export function specialKz(trip, amount, rate, today) {
  const fare = fareFor(trip, today);
  if (!fare) return null;
  const fixed = fare.prices[`${trip.query.passengers}-${trip.query.children || 0}`];
  const cost = toKz(amount, rate);
  return { id: fare.id, cost, amountAoa: cost > fixed ? cost + fare.extraKz : fixed };
}
