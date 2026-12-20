const API_BASE = 'http://127.0.0.1:8000/api/livres';

async function request(url = '', options = {}) {
  const response = await fetch(`${API_BASE}${url}`, {
    headers: {
      'Accept': 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...options,
  });

  const payload = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    const details = payload?.errors
      ? Object.values(payload.errors).flat().join(' — ')
      : payload?.message || `Erreur HTTP ${response.status}`;
    const error = new Error(details);
    error.status = response.status;
    throw error;
  }

  return payload;
}

export const livresApi = {
  list: () => request(''),
  create: (data) => request('', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/${id}`, { method: 'DELETE' }),
};