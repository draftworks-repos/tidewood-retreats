import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildChatHref,
  calculateNights,
  calculateStayEstimate,
  countActiveFilters,
  filterResorts,
  formatINR,
  isValidEmail,
  validateBookingInput,
  validateContactInput,
} from './booking';
import { MAX_PRICE, RESORTS } from './resorts';

test('formatINR formats Indian rupee currency with commas', () => {
  assert.equal(formatINR(24500), '₹24,500');
  assert.equal(formatINR(125000), '₹1,25,000');
});

test('calculateNights handles valid spans and invalid spans', () => {
  assert.equal(calculateNights('2027-01-10', '2027-01-13'), 3);
  assert.equal(calculateNights('2027-01-10', '2027-01-10'), 0);
  assert.equal(calculateNights('2027-01-14', '2027-01-10'), 0);
});

test('calculateStayEstimate computes nightly rate, subtotal, GST, and total', () => {
  const estimate = calculateStayEstimate(20000, 1.12, 2, 1);
  assert.equal(estimate.nightlyRate, 22400);
  assert.equal(estimate.subtotal, 44800);
  assert.equal(estimate.taxes, Math.round(44800 * 0.18));
  assert.equal(estimate.total, estimate.subtotal + estimate.taxes);
});

test('filterResorts filters by destination, stayType, and maxPrice', () => {
  assert.equal(
    filterResorts(RESORTS, { destination: 'All', stayType: 'All', maxPrice: MAX_PRICE }).length,
    8
  );
  assert.equal(
    filterResorts(RESORTS, { destination: 'Goa', stayType: 'All', maxPrice: MAX_PRICE }).length,
    1
  );
  assert.equal(
    filterResorts(RESORTS, { destination: 'All', stayType: 'Coastal', maxPrice: MAX_PRICE }).length,
    2
  );
  assert.equal(
    filterResorts(RESORTS, { destination: 'Goa', stayType: 'Desert', maxPrice: MAX_PRICE }).length,
    0
  );
  assert.equal(
    filterResorts(RESORTS, { destination: 'All', stayType: 'All', maxPrice: 19000 }).length,
    2
  );
});

test('countActiveFilters tracks non-default filter selections', () => {
  assert.equal(
    countActiveFilters({ destination: 'All', stayType: 'All', maxPrice: MAX_PRICE }, MAX_PRICE),
    0
  );
  assert.equal(
    countActiveFilters({ destination: 'Goa', stayType: 'Coastal', maxPrice: 25000 }, MAX_PRICE),
    3
  );
});

test('validation helpers flag missing and malformed input', () => {
  assert.equal(isValidEmail('guest@tidewood.in'), true);
  assert.equal(isValidEmail('not-an-email'), false);

  const bookingErrors = validateBookingInput({
    fullName: '',
    email: 'bad',
    phone: '12',
    checkIn: '2027-02-10',
    checkOut: '2027-02-09',
    guests: 2,
  });
  assert.ok(bookingErrors.fullName);
  assert.ok(bookingErrors.email);
  assert.ok(bookingErrors.phone);
  assert.ok(bookingErrors.dates);

  const validBookingErrors = validateBookingInput({
    fullName: 'Aarav Mehta',
    email: 'aarav@example.com',
    phone: '+91 98200 11223',
    checkIn: '2027-02-10',
    checkOut: '2027-02-12',
    guests: 2,
  });
  assert.equal(Object.keys(validBookingErrors).length, 0);

  const contactErrors = validateContactInput({
    fullName: 'Maya',
    email: 'maya@example.com',
    message: 'Hi',
  });
  assert.ok(contactErrors.message);
});

test('buildChatHref constructs wa.me URL with encoded prefilled text', () => {
  const url = buildChatHref('Hello Tidewood, I want to enquire about Goa.');
  assert.ok(url.startsWith('https://wa.me/'));
  assert.ok(url.includes('?text=Hello%20Tidewood%2C%20I%20want%20to%20enquire%20about%20Goa.'));
});
