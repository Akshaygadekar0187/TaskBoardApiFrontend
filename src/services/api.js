import axios from 'axios';

const baseURL = process.env.REACT_APP_API_BASE_URL || 'https://localhost:5001';

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export function parseApiError(err) {
  const res = err?.response;
  if (!res) return { message: 'Network error', errors: null };

  const data = res.data;
  if (data?.errors) return { message: 'Validation error', errors: data.errors };
  if (data?.message) return { message: data.message, errors: null };

  return { message: `Request failed (${res.status})`, errors: null };
}
