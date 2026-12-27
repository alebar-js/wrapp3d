import { useEffect, useMemo, useState } from 'react';
import { Artist, Track } from '../types';
import useLoading from '../lib/hooks/useLoading';
import { demoArtists, demoTracks } from '../data/demoValues';
import { ArtistScene } from '../components/BannerScene';

// Stand in for the network round-trip the signed-in page makes.
const fetchDemoArtists = () =>
  new Promise<Artist[]>((resolve) => {
    setTimeout(() => resolve(demoArtists), 500);
  });

const DemoArtistsPage = () => {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [getArtists, loading] = useLoading(fetchDemoArtists);

  useEffect(() => {
    getArtists().then(setArtists);
  }, [getArtists]);

  // The signed-in page fetches a top track per artist. There is no session
  // here, so pair artists with the demo tracks they appear on instead.
  const tracksByArtist = useMemo(() => {
    const map = new Map<string, Track>();
    (demoTracks as Track[]).forEach((track) => {
      track.artists.forEach(({ name }) => {
        if (track.preview_url && !map.has(name)) map.set(name, track);
      });
    });
    return map;
  }, []);

  return (
    <ArtistScene
      artists={artists}
      loading={loading}
      canPlay={(artist) => tracksByArtist.has(artist.name)}
      getAudio={async (artist) => tracksByArtist.get(artist.name)!}
    />
  );
};

DemoArtistsPage.title = 'Top Artists';
DemoArtistsPage.auth = false;

export default DemoArtistsPage;
