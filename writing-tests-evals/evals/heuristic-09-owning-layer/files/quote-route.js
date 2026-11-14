import { shippingFor } from './shipping.js';

export function handleQuote(request) {
    const fee = shippingFor(request.body.weightKg);
    return { status: 200, body: { weightKg: request.body.weightKg, fee } };
}
