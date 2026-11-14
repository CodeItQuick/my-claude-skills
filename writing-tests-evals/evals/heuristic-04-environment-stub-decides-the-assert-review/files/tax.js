const RATES = { ON: 0.13, QC: 0.14975 };

export function taxRateFor(order) {
    const region = process.env.TAX_REGION;
    if (!region) return 0;
    if (order.exempt) return 0;
    return RATES[region] ?? 0;
}
