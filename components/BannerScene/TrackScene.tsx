import React from 'react';
import Banner from '../Banner';
import BannerScene from './BannerScene';
import DetailPanel from './DetailPanel';
import { TimeRange, Track } from '../../types';
import { TRACKS_BACKGROUND, TRACKS_GRADIENT } from '../../util/constants';

interface TrackSceneProps {
  tracks: Track[];
  loading: boolean;
  background?: string;
  error?: string | null;
  onRetry?: () => void;
  timeRange?: TimeRange;
  onTimeRangeChange?: (timeRange: TimeRange) => void;
}

const TrackScene = ({
  tracks,
  loading,
  background = TRACKS_BACKGROUND,
  error,
  onRetry,
  timeRange,
  onTimeRangeChange,
}: TrackSceneProps) => (
  <BannerScene
    items={tracks}
    loading={loading}
    background={background}
    error={error}
    onRetry={onRetry}
    timeRange={timeRange}
    onTimeRangeChange={onTimeRangeChange}
    snapshotGradient={TRACKS_GRADIENT}
    snapshotName='wrapp3d-top-tracks'
    renderBanner={(track, select) => (
      <Banner
        topText={track.name}
        bottomText={track.artists[0]?.name ?? ''}
        audioSource={track.preview_url}
        imageURL={track.album.images[0]?.url}
        textOn='hover'
        // Spotify has no preview for a fair share of tracks.
        disabled={!track.preview_url}
        onSelect={select}
      />
    )}
    renderDetail={(track, close) => (
      <DetailPanel
        title={track.name}
        subtitle={track.artists.map((artist) => artist.name).join(', ')}
        imageURL={track.album.images[0]?.url}
        spotifyURL={
          track.external_urls?.spotify ??
          `https://open.spotify.com/track/${track.id}`
        }
        onClose={close}
        fields={[
          { label: 'Album', value: track.album.name },
          { label: 'Released', value: track.album.release_date },
          {
            label: 'Preview',
            value: track.preview_url ? 'Available' : 'Unavailable',
          },
        ]}
      />
    )}
  />
);

export default TrackScene;
