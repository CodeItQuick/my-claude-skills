export function parseLine(text) {
    const [level, ...rest] = text.split(': ');
    return { level, message: rest.join(': ') };
}
