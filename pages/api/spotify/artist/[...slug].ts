import { NextApiRequest, NextApiResponse } from 'next';
import {
  getArtist,
  getArtistRelated,
  getArtistTop,
  getTrack,
} from '../../../../lib/spotify';
import withSpotify from '../../../../lib/withSpotify';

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
  const { data } = await getArtistTop(refreshToken, artistId);
  if (!data.tracks?.length) {
    return res.status(404).json({ error: 'No top tracks for this artist' });
  }
  return res
    .status(200)
    .json(data.tracks[Math.floor(Math.random() * data.tracks.length)]);
};

const handler = async (
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const { slug } = req.query;
  const artistId = slug?.[0];
  const method = slug?.[1];
  if (!artistId) {
    return res.status(400).json({ error: 'Missing artist id' });
  }

  switch (method) {
    case 'albums': {
      return res.status(501).json({ error: 'Not implemented' });
    }
    case 'top-tracks': {
      return artistTopTracks(artistId, req, res, refreshToken);
    }
    case 'related-artists': {
      return relatedArtists(artistId, req, res, refreshToken);
    }
    case 'random-top-track': {
      return artistRandomTopTrack(artistId, req, res, refreshToken);
    }
    default: {
      return res.status(404).json({ error: `Unknown method '${method}'` });
    }
  }
};

export default withSpotify(handler);
