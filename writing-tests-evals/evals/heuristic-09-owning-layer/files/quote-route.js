import { shippingFor } from './shipping.js';

export function handleQuote(request) {
    if (request.body.weightKg === undefined) return { status: 400, body: { error: 'weightKg is required' } };
    const fee = shippingFor(request.body.weightKg);
    return { status: 200, body: { weightKg: request.body.weightKg, fee } };
}
