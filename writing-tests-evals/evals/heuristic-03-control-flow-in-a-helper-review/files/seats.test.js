import { describe, it, expect } from 'vitest';
import { createBooking } from './booking.js';

function requestFor(event, seats = 1) {
    return { event, seats };
}

function bookSeats(booking, request) {
    const reply = booking.reserve(request);
    if (!reply.reserved) return reply;
    booking.confirm(reply.bookingId);
    return reply;
}

describe('seats', () => {
    it('records no cancellation for a confirmed booking', () => {
        const booking = createBooking();
        bookSeats(booking, requestFor('workshop', 3));
        expect(booking.cancellations()).toEqual([]);
    });

    it('marks a confirmed booking as confirmed', () => {
        const booking = createBooking();
        bookSeats(booking, requestFor('keynote'));
        expect(booking.bookings()[0].confirmed).toBe(true);
    });
});
