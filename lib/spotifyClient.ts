import { Artist, TimeRange, Track } from '../types';

// Browser-side wrappers around the /api/spotify proxies. These never see a
// Spotify token — the API routes attach it server-side.

// Spotify caps a single /me/top request at 50 items.
const PAGE_SIZE = 50;

const getJSON = async <T>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(error || `Request failed: ${res.status}`);
  }
  return res.json();
};

const getList = async <T>(url: string): Promise<T[]> => {
  const data = await getJSON<T[]>(url);
  return Array.isArray(data) ? data : [];
};

// Walks Spotify's pages until `limit` items are collected or a short page ends it.
const getTopItems = async <T>(
  type: 'artists' | 'tracks',
  timeRange: TimeRange,
  limit: number
): Promise<T[]> => {
  const items: T[] = [];

  while (items.length < limit) {
    const page = await getList<T>(
      `/api/spotify/user/top?type=${type}&timeRange=${timeRange}` +
        `&limit=${Math.min(PAGE_SIZE, limit - items.length)}&offset=${
          items.length
        }`
    );
    items.push(...page);
    if (page.length < PAGE_SIZE) break;
  }

  return items.slice(0, limit);
};

export const fetchTopArtists = (
  timeRange: TimeRange = 'long_term',
  limit = PAGE_SIZE
) => getTopItems<Artist>('artists', timeRange, limit);

export const fetchTopTracks = (
  timeRange: TimeRange = 'long_term',
  limit = PAGE_SIZE
) => getTopItems<Track>('tracks', timeRange, limit);

export const fetchArtistRandomTopTrack = (artistId?: string) =>
  getJSON<Track>(`/api/spotify/artist/${artistId}/random-top-track`);

export const fetchRelatedArtists = (artistId?: string) =>
  getList<Artist>(`/api/spotify/artist/${artistId}/related-artists`);
