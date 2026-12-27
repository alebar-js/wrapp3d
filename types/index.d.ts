import { JWT } from 'next-auth/jwt';
import { SpotifyProfile } from 'next-auth/providers/spotify';

declare module 'next-auth/client' {
  export interface Session {
    token: JWT;
  }
}

type SpotifyUrls = {
  spotify: string;
};

type Followers = {
  // Spotify always returns null here; the field is reserved.
  href: string | null;
  total: number;
};

type Image = {
  height: number;
  url: string;
  width: number;
};

export type SpotifyAPIResponse<T> = {
  items: Array<T>;
};

export type Track = {
  album: Album;
  artists: SimplifiedArtist[];
  available_markets?: string[];
  external_urls?: SpotifyUrls;
  id: string;
  name: string;
  preview_url: string;
};

export type PlaylistItem = {
  added_at: string;
  added_by: SpotifyProfile;
  is_local: boolean;
  track: Track;
};
// Nested artist references (on albums and tracks) are "simplified" objects:
// no images, genres or follower counts.
export type SimplifiedArtist = {
  name: string;
  external_urls?: SpotifyUrls;
  id?: string;
  images?: Image[];
};

export type Artist = SimplifiedArtist & {
  genres?: string[];
  images: Image[];
  followers?: Followers;
};

export type Album = {
  album_type: string;
  artists: SimplifiedArtist[];
  images: Image[];
  id: string;
  name: string;
  release_date: string;
};

type Planet = {
  position: THREE.Vector3;
  artist: Artist;
};

type LayoutName = 'helix' | 'sphere' | 'table' | 'grid';

export type TimeRange = 'short_term' | 'medium_term' | 'long_term';

// @react-three/fiber
type FontData = {
  boundingBox: {
    yMax: number;
    yMin: number;
  };
  familyName: string;
  glyphs: {
    [k: string]: Glyph;
  };
  resolution: number;
  underlineThickness: number;
};

type Glyph = {
  _cachedOutline: string[];
  ha: number;
  o: string;
};
