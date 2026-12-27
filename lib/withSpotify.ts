import axios from 'axios';
import { NextApiRequest, NextApiResponse } from 'next';
import { getToken } from 'next-auth/jwt';
import { SpotifyAuthError } from './spotify';

type SpotifyHandler = (
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => unknown | Promise<unknown>;

const PASS_THROUGH: Record<number, string> = {
  401: 'Spotify session expired, please sign in again',
  403: 'Spotify does not allow this request',
  404: 'Not found on Spotify',
  429: 'Spotify rate limit reached, try again shortly',
};

// Wraps an API route with the two things every Spotify proxy needs: the refresh
// token, read from the encrypted cookie so it never appears in the
// browser-readable session, and error handling that keeps tokens out of logs.
const withSpotify =
  (handler: SpotifyHandler) =>
  async (req: NextApiRequest, res: NextApiResponse) => {
    const token = await getToken({ req });
    if (!token?.refreshToken) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    try {
      return await handler(req, res, token.refreshToken);
    } catch (err) {
      // Never log the error itself: axios errors carry the Authorization header.
      const path = req.url?.split('?')[0];

      if (err instanceof SpotifyAuthError) {
        console.error(`${path}: token refresh failed (${err.code})`);
        return err.code === 'invalid_grant'
          ? res.status(401).json({ error: PASS_THROUGH[401] })
          : res
              .status(502)
              .json({ error: 'Could not authenticate to Spotify' });
      }

      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        console.error(`${path}: Spotify responded ${status ?? err.code}`);
        const retryAfter = err.response?.headers?.['retry-after'];
        if (status === 429 && retryAfter) {
          res.setHeader('Retry-After', String(retryAfter));
        }
        return status && PASS_THROUGH[status]
          ? res.status(status).json({ error: PASS_THROUGH[status] })
          : res.status(502).json({ error: 'Spotify is unavailable' });
      }

      console.error(`${path}: ${err instanceof Error ? err.name : 'error'}`);
      return res.status(500).json({ error: 'Something went wrong' });
    }
  };

export default withSpotify;
