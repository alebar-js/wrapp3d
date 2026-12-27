import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';
import { getPlaylist } from '../../../../lib/spotify';

const getPlaylistById = async (
  playlistId: string,
  res: NextApiResponse,
  refreshToken: string
) => {
  const response = await getPlaylist(refreshToken, playlistId);
  return res.status(200).json(response.data);
};

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { slug } = req.query;
  const playlistId = slug?.[0];
  const session = await getSession({ req });
  if (!session) return res.status(401).json({ error: 'Not authenticated' });

  if (!playlistId)
    return res.status(400).json({ error: 'Missing playlist id' });
  return getPlaylistById(playlistId, res, session.token.refreshToken);
};

export default handler;
