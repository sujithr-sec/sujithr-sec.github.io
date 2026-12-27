import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site.config';

export type Post = CollectionEntry<'posts'>;
const visible = (e: { data: { draft: boolean } }) => SITE.showDrafts || !e.data.draft;

export const getPosts = async () =>
  (await getCollection('posts', visible)).sort((a, b) => +b.data.date - +a.data.date || a.data.title.localeCompare(b.data.title));

export const seriesKey = (p: Post) => [p.data.topic, ...p.data.path].join(' › ');
export const inOrder = (a: Post, b: Post) => (a.data.order ?? 1e6) - (b.data.order ?? 1e6) || +a.data.date - +b.data.date;
export const seriesOf = (p: Post, all: Post[]) =>
  p.data.path.length ? all.filter((o) => seriesKey(o) === seriesKey(p)).sort(inOrder) : [];

// Related: same sub-topic first, then the rest of the topic. Posts already in this series are left out.
export const relatedTo = (p: Post, all: Post[]) =>
  all
    .filter((o) => o.id !== p.id && o.data.topic === p.data.topic && !(p.data.path.length && seriesKey(o) === seriesKey(p)))
    .sort((a, b) => +(b.data.path[0] === p.data.path[0]) - +(a.data.path[0] === p.data.path[0]))
    .slice(0, 3);

export const minutes = (body = '') => Math.max(1, Math.round(body.trim().split(/\s+/).length / 220));
export const fmt = (d: Date) => d.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const iso = (d: Date) => d.toISOString().slice(0, 10);
