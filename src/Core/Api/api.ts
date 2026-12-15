import type { ApiProblemDetail } from './Types/ApiProblemDetail';
import NetworkError from './Types/NetworkError';
import ApiError from './Types/ApiError';

const API_URL = '/api'

function jsonParseHelper(text: string) {
  if (text.length === 0)
    return null;

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function apiFetch<T = void>(url: string, options: RequestInit = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(API_URL + url, {
      credentials: 'include',
      ...options,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError')
      throw err;

    throw new NetworkError('Nieudane połączenie');
  }

  const body = await response.text();
  const data = jsonParseHelper(body);

  if (!response.ok)
    throw new ApiError(response.status, data as ApiProblemDetail | undefined);

  if (body.length > 0)
    return data as T;
  else
    return undefined as T;
}

export const api = {
  get: async <T = void>(url: string) => {
    return apiFetch<T>(url);
  },

  post: async <T = void>(url: string, body?: unknown) => {
    return apiFetch<T>(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  },

  put: async <T = void>(url: string, body?: unknown) => {
    return apiFetch<T>(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  },

  delete: async <T = void>(url: string, body?: unknown) => {
    return apiFetch<T>(url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  },
};

export default api;