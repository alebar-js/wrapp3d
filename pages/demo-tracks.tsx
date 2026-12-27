import { useEffect, useState } from 'react';
import { Track } from '../types';
import useLoading from '../lib/hooks/useLoading';
import { demoTracks } from '../data/demoValues';
import { TrackScene } from '../components/BannerScene';

// Stand in for the network round-trip the signed-in page makes.
const fetchDemoTracks = () =>
  new Promise<Track[]>((resolve) => {
    setTimeout(() => resolve(demoTracks), 500);
  });

const DemoTracksPage = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [getTracks, loading] = useLoading(fetchDemoTracks);

  useEffect(() => {
    getTracks().then(setTracks);
  }, [getTracks]);

  return <TrackScene tracks={tracks} loading={loading} />;
};

DemoTracksPage.title = 'Top Tracks';
DemoTracksPage.auth = false;

export default DemoTracksPage;
