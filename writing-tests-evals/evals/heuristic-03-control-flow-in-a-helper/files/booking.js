const capacity = { workshop: 2, keynote: 50 };

export function createBooking() {
    const bookings = [];
    const cancellations = [];
    return {
        reserve(request) {
            if ((capacity[request.event] ?? 0) < request.seats) {
                return { reserved: false, reason: 'sold out' };
            }
            const booking = { id: bookings.length + 1, request, confirmed: false };
            bookings.push(booking);
            return { reserved: true, bookingId: booking.id };
        },
        confirm(bookingId) {
            const booking = bookings.find((candidate) => candidate.id === bookingId);
            booking.confirmed = true;
            cancellations.push({ bookingId, reason: 'none' });
        },
        bookings() {
            return bookings;
        },
        cancellations() {
            return cancellations;
        },
    };
}
