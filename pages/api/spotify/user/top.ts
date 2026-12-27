import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/react';
import { getUserTopItems } from '../../../../lib/spotify';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const session = await getSession({ req });
  if (!session) return res.status(401).json({ error: 'Not authenticated' });

  var { timeRange, limit, type, offset } = req.query;

  timeRange = Array.isArray(timeRange) ? timeRange[0] : timeRange;
  timeRange = timeRange || '';
  type = Array.isArray(type) ? type[0] : type;
  type = type || '';
  limit = Array.isArray(limit) ? limit[0] : limit;
  let lim = Number(limit) || 50;
  offset = Array.isArray(offset) ? offset[0] : offset;
  const off = Number(offset) || 0;

  const refreshToken = session.token.refreshToken;

  const response = await getUserTopItems(
    refreshToken,
    type,
    timeRange,
    lim,
    off
  );
  return res.json(response.data.items);
};

export default handler;
