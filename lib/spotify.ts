import axios from 'axios';

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const basic = Buffer.from(`${client_id}:${client_secret}`).toString('base64');
const SPOTIFY_API = 'https://api.spotify.com/v1';
const TOKEN_API = 'https://accounts.spotify.com/api/token';

// Carries only Spotify's error code, so it is safe to log.
export class SpotifyAuthError extends Error {
  constructor(public code: string) {
    super(`Spotify token refresh failed: ${code}`);
    this.name = 'SpotifyAuthError';
  }
}

type CachedToken = { access_token: string; expiresAt: number };

// Every request used to buy a fresh access token, costing an extra round-trip
// per call. Spotify's tokens last an hour, so hold them until just before expiry.
const tokenCache = new Map<string, CachedToken>();
const TOKEN_EXPIRY_MARGIN_MS = 60_000;

const requestAccessToken = async (refreshToken: string) => {
  const response = await fetch(TOKEN_API, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      scope:
        'user-read-private user-read-email user-read-playback-position user-top-read user-read-recently-played',
    }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.access_token) {
    throw new SpotifyAuthError(body.error ?? `http_${response.status}`);
  }
  return body;
};

export const getAccessToken = async (
  refreshToken: string
): Promise<{ access_token: string }> => {
  const cached = tokenCache.get(refreshToken);
  if (cached && cached.expiresAt > Date.now()) {
    return { access_token: cached.access_token };
  }

  const token = await requestAccessToken(refreshToken);
  tokenCache.set(refreshToken, {
    access_token: token.access_token,
    // expires_in is seconds; fall back to a conservative 30 minutes.
    expiresAt:
      Date.now() +
      (Number(token.expires_in) * 1000 || 1_800_000) -
      TOKEN_EXPIRY_MARGIN_MS,
  });
  return token;
};

export const getUser = async (refreshToken: string) => {
  const { access_token } = await getAccessToken(refreshToken);
  return axios.get(`${SPOTIFY_API}/me`, {
    headers: {
      Authorization: `Bearer ${access_token}`,
      'user-agent': 'ANYTHING',
    },
  });
};

export const getUserPlaylists = async (refreshToken: string) => {
  const auth = await getAccessToken(refreshToken);
  const accessToken = auth.access_token;
  return axios.get(`${SPOTIFY_API}/me/playlists`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'user-agent': 'ANYTHING',
    },
  });
};

export const getUserTopItems = async (
  refreshToken: string,
  type: string,
  timeRange: string,
  limit: number,
  offset: number = 0
) => {
  const token = await getAccessToken(refreshToken);
  const access_token = token.access_token;
  const params = new URLSearchParams({});
  timeRange && params.append('time_range', timeRange);
  // Spotify caps a single page at 50.
  params.append('limit', String(Math.min(limit || 50, 50)));
  offset && params.append('offset', String(offset));
  const queryParams = params.toString();

  return axios.get(`${SPOTIFY_API}/me/top/${type}?${queryParams}`, {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  });
};

export const getArtist = async (refreshToken: string, artistId: string) => {
  const { access_token } = await getAccessToken(refreshToken);
  return axios.get(`${SPOTIFY_API}/artists/${artistId}`, {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  });
};

export const getArtistRelated = async (
  refreshToken: string,
  artistId: string
) => {
  const { access_token } = await getAccessToken(refreshToken);
  return axios.get(`${SPOTIFY_API}/artists/${artistId}/related-artists`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
};

export const getArtistTop = async (refreshToken: string, artistId: string) => {
  const { access_token } = await getAccessToken(refreshToken);
  return axios.get(`${SPOTIFY_API}/artists/${artistId}/top-tracks?market=US`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
};

export const getTrack = async (refreshToken: string, trackId: string) => {
  const { access_token } = await getAccessToken(refreshToken);
  return axios.get(`${SPOTIFY_API}/tracks/${trackId}`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
};

export const getPlaylist = async (refreshToken: string, playlistId: string) => {
  const token = await getAccessToken(refreshToken);
  const access_token = token.access_token;
  return axios.get(`${SPOTIFY_API}/playlists/${playlistId}`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
};
