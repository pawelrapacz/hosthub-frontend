import type { ApiProblemDetail } from './ApiProblemDetail';

export default class ApiError extends Error {
  constructor(status: number, problem?: ApiProblemDetail) {
    super(problem?.detail ?? problem?.title ?? `Błąd HTTP: ${status}`);
    this.name = 'ApiError';
    this.status = status;
    this.problem = problem;
  }

  readonly status?: number;
  readonly problem?: ApiProblemDetail;
}
