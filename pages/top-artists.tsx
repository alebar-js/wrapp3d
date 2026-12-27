import { useCallback, useEffect, useState } from 'react';
import { Artist, TimeRange } from '../types';
import useLoading from '../lib/hooks/useLoading';
import { fetchRelatedArtists, fetchTopArtists } from '../lib/spotifyClient';
import { ArtistScene } from '../components/BannerScene';

const TopArtistsPage = () => {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('long_term');
  const [error, setError] = useState<string | null>(null);
  // Set while drilled into one artist's related artists.
  const [relatedTo, setRelatedTo] = useState<Artist | null>(null);
  const [getArtists, loading] = useLoading(fetchTopArtists);
  const [getRelated, loadingRelated] = useLoading(fetchRelatedArtists);

  const loadTop = useCallback(() => {
    setError(null);
    setRelatedTo(null);
    getArtists(timeRange)
      .then(setArtists)
      .catch((err) => setError(err.message));
  }, [getArtists, timeRange]);

  useEffect(() => {
    loadTop();
  }, [loadTop]);

  const exploreRelated = (artist: Artist) => {
    setError(null);
    setRelatedTo(artist);
    getRelated(artist.id)
      .then(setArtists)
      .catch((err) => setError(err.message));
  };

  return (
    <ArtistScene
      artists={artists}
      loading={loading || loadingRelated}
      error={error}
      onRetry={loadTop}
      timeRange={relatedTo ? undefined : timeRange}
      onTimeRangeChange={relatedTo ? undefined : setTimeRange}
      onExploreRelated={exploreRelated}
    >
      {relatedTo && (
        <div className='absolute left-4 top-4 z-20 flex items-center gap-3 text-white'>
          <button
            onClick={loadTop}
            className='rounded-full bg-white px-3 py-1.5 text-xs font-bold text-black'
          >
            ← Back to your top artists
          </button>
          <span className='text-xs'>Related to {relatedTo.name}</span>
        </div>
      )}
    </ArtistScene>
  );
};

TopArtistsPage.title = 'Top Artists';
TopArtistsPage.auth = true;

export default TopArtistsPage;
