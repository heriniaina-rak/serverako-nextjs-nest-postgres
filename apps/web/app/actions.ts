'use server';

import { revalidatePath } from 'next/cache';
import { addNote, deleteNote } from '@/lib/api';

export async function createNote(form: FormData) {
  const text = String(form.get('text') ?? '').trim().slice(0, 500);
  if (text) await addNote(text);
  revalidatePath('/');
}

export async function removeNote(form: FormData) {
  const id = Number(form.get('id'));
  if (Number.isInteger(id)) await deleteNote(id);
  revalidatePath('/');
}
