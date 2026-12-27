import React from 'react';
import Banner from '../Banner';
import BannerScene from './BannerScene';
import DetailPanel from './DetailPanel';
import { Artist, TimeRange, Track } from '../../types';
import { fetchArtistRandomTopTrack } from '../../lib/spotifyClient';
import { genreColor, genreLegend } from '../../lib/genreColors';
import { ARTISTS_BACKGROUND, ARTISTS_GRADIENT } from '../../util/constants';

interface ArtistSceneProps {
  artists: Artist[];
  loading: boolean;
  background?: string;
  error?: string | null;
  onRetry?: () => void;
  timeRange?: TimeRange;
  onTimeRangeChange?: (timeRange: TimeRange) => void;
  /** Replaces the scene with this artist's related artists. */
  onExploreRelated?: (artist: Artist) => void;
  /** Source of the preview played on click. */
  getAudio?: (artist: Artist) => Promise<Track>;
  /** Artists with no reachable preview are dimmed and ignore play clicks. */
  canPlay?: (artist: Artist) => boolean;
  children?: React.ReactNode;
}

const ArtistScene = ({
  artists,
  loading,
  background = ARTISTS_BACKGROUND,
  error,
  onRetry,
  timeRange,
  onTimeRangeChange,
  onExploreRelated,
  getAudio = (artist) => fetchArtistRandomTopTrack(artist.id),
  canPlay = () => true,
  children,
}: ArtistSceneProps) => (
  <BannerScene
    items={artists}
    loading={loading}
    background={background}
    error={error}
    onRetry={onRetry}
    timeRange={timeRange}
    onTimeRangeChange={onTimeRangeChange}
    legend={genreLegend(artists)}
    snapshotGradient={ARTISTS_GRADIENT}
    snapshotName='wrapp3d-top-artists'
    renderBanner={(artist, select) => (
      <Banner
        topText=''
        bottomText={artist.name}
        // Artists have no preview of their own; one is fetched on click.
        audioSource=''
        imageURL={artist.images[0]?.url}
        textOn='hover'
        accentColor={genreColor(artist.genres)}
        disabled={!canPlay(artist)}
        getAudioCallback={() => getAudio(artist)}
        onSelect={select}
      />
    )}
    renderDetail={(artist, close) => (
      <DetailPanel
        title={artist.name}
        subtitle={artist.genres?.slice(0, 3).join(', ')}
        imageURL={artist.images[0]?.url}
        spotifyURL={
          artist.external_urls?.spotify ??
          (artist.id
            ? `https://open.spotify.com/artist/${artist.id}`
            : undefined)
        }
        onClose={close}
        fields={
          artist.followers
            ? [
                {
                  label: 'Followers',
                  value: artist.followers.total.toLocaleString(),
                },
              ]
            : []
        }
      >
        {onExploreRelated && (
          <button
            onClick={() => {
              onExploreRelated(artist);
              close();
            }}
            className='mt-3 w-full rounded-full bg-white px-3 py-1.5 text-xs font-bold text-black'
          >
            Explore related artists
          </button>
        )}
      </DetailPanel>
    )}
  >
    {children}
  </BannerScene>
);

export default ArtistScene;
