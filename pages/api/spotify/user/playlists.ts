import { getUserPlaylists } from '../../../../lib/spotify';
import { getSession } from 'next-auth/react';
import { NextApiRequest, NextApiResponse } from 'next';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const session = await getSession({ req });
  if (!session) return res.status(401).json({ error: 'Not authenticated' });

  const response = await getUserPlaylists(session.token.refreshToken);

  return res.status(200).json(response.data);
};

export default handler;
