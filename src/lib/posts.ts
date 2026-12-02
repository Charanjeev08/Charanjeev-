// "Off the clock" sports posts, read from Keystatic (content/posts).
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

export const SPORTS = [
  { value: 'football', label: 'Football' },
  { value: 'cricket', label: 'Cricket' },
  { value: 'f1', label: 'F1' },
] as const;

export const sportLabel = (v: string) => SPORTS.find((s) => s.value === v)?.label ?? v;

/** Extracts the 11-character video id from common YouTube link formats. */
export function youtubeId(url?: string | null): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export const formatDate = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export async function getPosts() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const all = await reader.collections.posts.all();
  return all
    .filter((p) => !p.entry.draft)
    .sort((a, b) => (b.entry.date ?? '').localeCompare(a.entry.date ?? ''));
}
