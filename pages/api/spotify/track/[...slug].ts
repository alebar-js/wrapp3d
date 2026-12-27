import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';
import { getTrack } from '../../../../lib/spotify';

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

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query;
  const trackId = slug?.[0];
  const session = await getSession({ req });
  if (!session) return res.status(401).json({ error: 'Not authenticated' });

  if (!trackId) return res.status(400).json({ error: 'Missing track id' });
  return getTrackById(trackId, req, res, session.token.refreshToken);
};

export default handler;
