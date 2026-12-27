import { NextApiRequest, NextApiResponse } from 'next';
import { getTrack } from '../../../../lib/spotify';
import withSpotify from '../../../../lib/withSpotify';

const getTrackById = async (
  trackId: string,
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const response = await getTrack(refreshToken, trackId);
  // A single track is returned as the object itself.
  return res.status(200).json(response.data);
};

const handler = async (
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const { slug } = req.query;
  const trackId = slug?.[0];
  if (!trackId) return res.status(400).json({ error: 'Missing track id' });
  return getTrackById(trackId, req, res, refreshToken);
};

export default withSpotify(handler);
