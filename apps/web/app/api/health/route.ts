import { connection } from 'next/server';
import { apiHealth } from '@/lib/api';

// Healthcheck du frontend : 200 seulement si le backend (et donc la base) répond.
export async function GET() {
  await connection();
  try {
    const api = await apiHealth();
    return Response.json({ ok: true, api: 'ok', database: api.database });
  } catch {
    return Response.json({ ok: false, api: 'injoignable' }, { status: 503 });
  }
}
