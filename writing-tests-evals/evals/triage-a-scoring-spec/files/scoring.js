export const BONUS_RATE = 0.1;
export const STARTING_POINTS = 1000;

export function bonusFor(points) {
    return Math.round(points * BONUS_RATE);
}

export function penaltyFor(points) {
    return Math.floor(points / 3);
}

export class Scoreboard {
    constructor(draw = Math.random) {
        this.points = STARTING_POINTS;
        this.history = [];
        this.draw = draw;
    }

    award() {
        const base = 10 + Math.floor(this.draw() * 41);
        const gain = base + bonusFor(base);
        this.points += gain;
        this.history.push(gain);
        return gain;
    }

    penalize(points) {
        const loss = penaltyFor(points);
        this.points -= loss;
        return loss;
    }
}
