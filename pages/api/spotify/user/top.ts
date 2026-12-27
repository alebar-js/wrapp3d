import { NextApiRequest, NextApiResponse } from 'next';
import { getUserTopItems } from '../../../../lib/spotify';
import withSpotify from '../../../../lib/withSpotify';

const handler = async (
  req: NextApiRequest,
  res: NextApiResponse,
  refreshToken: string
) => {
  var { timeRange, limit, type, offset } = req.query;

  timeRange = Array.isArray(timeRange) ? timeRange[0] : timeRange;
  timeRange = timeRange || '';
  type = Array.isArray(type) ? type[0] : type;
  type = type || '';
  limit = Array.isArray(limit) ? limit[0] : limit;
  let lim = Number(limit) || 50;
  offset = Array.isArray(offset) ? offset[0] : offset;
  const off = Number(offset) || 0;

  const response = await getUserTopItems(
    refreshToken,
    type,
    timeRange,
    lim,
    off
  );
  return res.json(response.data.items);
};

export default withSpotify(handler);
