const ALLOWED = ['https://quiz.example.com/home'];

export function redirectFor(target) {
    const location = ALLOWED.includes(target) ? target : '/';
    return { status: 302, location };
}
