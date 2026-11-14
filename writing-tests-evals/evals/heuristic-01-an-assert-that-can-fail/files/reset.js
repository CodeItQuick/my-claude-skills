export function resetLink(email, tokens) {
    const token = tokens.get(email) ?? '';
    return { url: `https://quiz.example.com/reset?token=${token}` };
}

export function newToken() {
    return crypto.randomUUID();
}
