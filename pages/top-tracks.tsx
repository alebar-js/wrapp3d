import { useCallback, useEffect, useState } from 'react';
import { TimeRange, Track } from '../types';
import useLoading from '../lib/hooks/useLoading';
import { fetchTopTracks } from '../lib/spotifyClient';
import { TrackScene } from '../components/BannerScene';

const TopTracksPage = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('long_term');
  const [error, setError] = useState<string | null>(null);
  const [getTracks, loading] = useLoading(fetchTopTracks);

  const load = useCallback(() => {
    setError(null);
    getTracks(timeRange)
      .then(setTracks)
      .catch((err) => setError(err.message));
  }, [getTracks, timeRange]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <TrackScene
      tracks={tracks}
      loading={loading}
      error={error}
      onRetry={load}
      timeRange={timeRange}
      onTimeRangeChange={setTimeRange}
    />
  );
};

TopTracksPage.title = 'Top Tracks';
TopTracksPage.auth = true;

export default TopTracksPage;
