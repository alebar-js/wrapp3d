import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';
import {
  getArtist,
  getArtistRelated,
  getArtistTop,
  getTrack,
} from '../../../../lib/spotify';

const relatedArtists = async (
  artistId: string,
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const response = await getArtistRelated(refreshToken, artistId);
  // Spotify returns { artists: [...] } here, not { items: [...] }.
  return res.status(200).json(response.data.artists);
};

const artistTopTracks = async (
  artistId: string,
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const response = await getArtistTop(refreshToken, artistId);
  // Spotify returns { tracks: [...] } here, not { items: [...] }.
  return res.status(200).json(response.data.tracks);
};

const artistRandomTopTrack = async (
  artistId: string,
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const items = await getArtistTop(refreshToken, artistId);
  return res
    .status(200)
    .json(
      items.data.tracks[Math.floor(Math.random() * items.data.tracks.length)]
    );
};

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query;
  const artistId = slug?.[0];
  const method = slug?.[1];
  const session = await getSession({ req });
  if (!session) return res.status(401).json({ error: 'Not authenticated' });
  if (!artistId) {
    return res.status(400).json({ error: 'Missing artist id' });
  }

  switch (method) {
    case 'albums': {
      return res.status(501).json({ error: 'Not implemented' });
    }
    case 'top-tracks': {
      return artistTopTracks(artistId, req, res, session.token.refreshToken);
    }
    case 'related-artists': {
      return relatedArtists(artistId, req, res, session.token.refreshToken);
    }
    case 'random-top-track': {
      return artistRandomTopTrack(
        artistId,
        req,
        res,
        session.token.refreshToken
      );
    }
    default: {
      return res.status(404).json({ error: `Unknown method '${method}'` });
    }
  }
};

export default handler;
