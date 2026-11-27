import 'server-only';

// Appels au backend NestJS, côté serveur uniquement : le navigateur ne voit jamais l'API.
// API_URL vise le service privé « api » du projet (réseau privé de Serverako).
const base = () => {
  const url = process.env.API_URL;
  if (!url) throw new Error('API_URL manquante');
  return url.replace(/\/$/, '');
};

export type Note = { id: number; text: string; createdAt: string };

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${base()}${path}`, {
    ...init,
    headers: { 'content-type': 'application/json', ...init?.headers },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`API ${path} : ${res.status}`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const listNotes = () => call<Note[]>('/notes');
export const addNote = (text: string) => call<Note>('/notes', { method: 'POST', body: JSON.stringify({ text }) });
export const deleteNote = (id: number) => call<void>(`/notes/${id}`, { method: 'DELETE' });
export const apiHealth = () => call<{ ok: boolean; database: string }>('/health');
