import { getUserPlaylists } from '../../../../lib/spotify';
import withSpotify from '../../../../lib/withSpotify';
import { NextApiRequest, NextApiResponse } from 'next';

const handler = async (
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  const response = await getUserPlaylists(refreshToken);

  return res.status(200).json(response.data);
};

export default withSpotify(handler);
