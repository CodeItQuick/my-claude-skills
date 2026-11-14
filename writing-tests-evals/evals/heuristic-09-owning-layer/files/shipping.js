export function shippingFor(weightKg) {
    if (weightKg === 0) return null;
    if (weightKg <= 1) return 5;
    if (weightKg <= 10) return 12;
    return 25;
}
