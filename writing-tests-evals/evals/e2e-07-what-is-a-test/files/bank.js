export const bank = [
    { id: 'q1', correct: true },
    { id: 'q2', correct: false },
];

for (const question of bank) {
    if (!question.id) throw new Error('every question needs an id');
}
