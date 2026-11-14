export function createStock(count) {
    return {
        count,
        remove(amount) {
            this.count = Math.max(0, this.count - amount);
        },
        add(amount) {
            this.count += amount;
        },
        isLow() {
            return this.count < 2;
        },
    };
}
