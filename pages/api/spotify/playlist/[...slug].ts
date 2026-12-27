import { NextApiRequest, NextApiResponse } from 'next';
import { getPlaylist } from '../../../../lib/spotify';
import withSpotify from '../../../../lib/withSpotify';

const getPlaylistById = async (
  playlistId: string,
  res: NextApiResponse,
  refreshToken: string
) => {
  const response = await getPlaylist(refreshToken, playlistId);
  return res.status(200).json(response.data);
};

const handler = async (
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const { slug } = req.query;
  const playlistId = slug?.[0];
  if (!playlistId)
    return res.status(400).json({ error: 'Missing playlist id' });
  return getPlaylistById(playlistId, res, refreshToken);
};

export default withSpotify(handler);
