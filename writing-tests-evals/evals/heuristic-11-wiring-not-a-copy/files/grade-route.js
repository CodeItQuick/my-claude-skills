import { gradeFor } from './grade.js';

const SCORES = { ana: 95, bo: 85, cy: 75, di: 40 };

export function handleGrade(request) {
    const score = SCORES[request.params.student];
    if (score === undefined) return { status: 404, body: { error: 'unknown student' } };
    return { status: 200, body: { student: request.params.student, grade: gradeFor(score) } };
}
