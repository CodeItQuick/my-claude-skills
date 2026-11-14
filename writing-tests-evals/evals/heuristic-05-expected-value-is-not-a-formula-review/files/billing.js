export function partialRefund(price, fraction) {
    return Math.round(price * fraction);
}

export function invoicesByAmount(invoices) {
    return [...invoices].sort((a, b) => b.amount - a.amount);
}
