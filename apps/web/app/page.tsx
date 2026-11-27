import { connection } from 'next/server';
import { listNotes } from '@/lib/api';
import { createNote, removeNote } from './actions';

export default async function Home() {
  await connection(); // lu à chaque requête, jamais au build (l'API n'existe pas pendant le build)
  const notes = await listNotes();
  return (
    <main>
      <h1>Notes</h1>
      <p>
        Frontend Next.js 16 → backend NestJS (privé, <code>API_URL</code>) → PostgreSQL.
      </p>
      <form className="add" action={createNote}>
        <input type="text" name="text" placeholder="Nouvelle note" maxLength={500} required />
        <button type="submit">Ajouter</button>
      </form>
      {notes.length === 0 ? (
        <p><small>Aucune note pour l’instant.</small></p>
      ) : (
        <ul>
          {notes.map((n) => (
            <li key={n.id}>
              <span>
                {n.text} <small>· {new Date(n.createdAt).toLocaleString('fr-FR')}</small>
              </span>
              <form action={removeNote}>
                <input type="hidden" name="id" value={n.id} />
                <button type="submit" aria-label={`Supprimer « ${n.text} »`}>Supprimer</button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
