// Super Duper Summer Calendar — data
// Range: June 22, 2026 – August 31, 2026

const RANGE_START = new Date(2026, 5, 22); // June 22, 2026
const RANGE_END   = new Date(2026, 7, 31); // August 31, 2026

// Recurring weekly schedule, keyed by JS day-of-week (0 = Sun ... 6 = Sat)
const RECURRING = {
  0: [ // Sunday
    { cat: 'work', time: '11:00 AM–6:30 PM', note: 'Phone' }
  ],
  1: [ // Monday
    { cat: 'work', time: '7:45 AM–2:45 PM', note: 'WC Office' },
    { cat: 'zumba', time: '5:00 PM', note: 'Zumba' }
  ],
  2: [ // Tuesday
    { cat: 'zumba', time: '9:00 AM', note: 'Dance Fusion' }
  ],
  3: [ // Wednesday
    { cat: 'zumba', time: '5:00 PM', note: 'Zumba' }
  ],
  4: [ // Thursday
    { cat: 'zumba', time: '9:00 AM', note: 'Dance Fusion' }
  ],
  5: [ // Friday
    { cat: 'work', time: '8:45 AM–2:30 PM', note: 'Visitor Center' },
    { cat: 'zumba', time: '5:00 PM', note: 'Zumba' }
  ],
  6: [ // Saturday
    { cat: 'zumba', time: '9:30 AM', note: 'Zumba' }
  ]
};

// One-off events, keyed by ISO date (YYYY-MM-DD)
const EVENTS = {
  '2026-07-01': [ { cat: 'events', time: '', note: 'Kerry Walsh' } ],
  '2026-07-03': [
    { cat: 'events', time: '', note: 'Sylvia Earle' },
    { cat: 'events', time: '', note: 'Preservation Hall Jazz Band' },
    { cat: 'events', time: '2:00 PM', note: 'Anna North (author)' }
  ],
  '2026-07-05': [ { cat: 'events', time: '3:30 PM', note: 'Stefan Fatsis (author)' } ],
  '2026-07-07': [ { cat: 'events', time: '', note: 'Chuck Todd' } ],
  '2026-07-10': [
    { cat: 'events', time: '', note: 'Neil deGrasse Tyson' },
    { cat: 'events', time: '', note: 'Trombone Shorty' }
  ],
  '2026-07-11': [ { cat: 'events', time: '', note: 'Movie: Pressure' } ],
  '2026-07-17': [
    { cat: 'events', time: '', note: 'EJ Dionne' },
    { cat: 'events', time: '', note: 'Harry Connick Jr.' }
  ],
  '2026-07-19': [ { cat: 'events', time: '3:30 PM', note: 'Mary Alice Monroe (author)' } ],
  '2026-07-20': [ { cat: 'events', time: '10:45 AM', note: 'David Wallace Wells' } ],
  '2026-07-24': [
    { cat: 'events', time: '', note: 'Rainn Wilson' },
    { cat: 'events', time: '', note: 'Improv Night' }
  ],
  '2026-07-25': [ { cat: 'events', time: '', note: 'Play: Erasers' } ],
  '2026-07-27': [ { cat: 'events', time: '', note: 'Melissa Etheridge' } ],
  '2026-07-29': [ { cat: 'events', time: '', note: 'Natalie Merchant' } ],
  '2026-07-31': [
    { cat: 'events', time: '', note: 'Fredrik Backman' },
    { cat: 'events', time: '2:00 PM', note: 'Tessa Hulls (author)' }
  ],
  '2026-08-03': [ { cat: 'events', time: '', note: 'Ken Burns' } ],
  '2026-08-04': [ { cat: 'events', time: '', note: 'Ken Burns' } ],
  '2026-08-22': [ { cat: 'events', time: '', note: 'Rhiannon Giddens' } ],
  '2026-08-23': [ { cat: 'events', time: '', note: 'Greg Boyle' } ],
  '2026-08-25': [ { cat: 'events', time: '', note: 'Naturalization Ceremony' } ],
  '2026-08-26': [ { cat: 'events', time: '', note: 'Henry Louis Gates' } ],
  '2026-08-28': [ { cat: 'events', time: '2:00 PM', note: 'Kelly Link (author)' } ]
};

const CATEGORY_LABELS = {
  work: 'Work',
  zumba: 'Zumba',
  events: 'Events',
  other: 'Other'
};
