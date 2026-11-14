export function summarize(answers) {
    const correct = answers.filter((answer) => answer.correct).length;
    return { correct, total: answers.length, percent: Math.round((correct / answers.length) * 100) };
}
