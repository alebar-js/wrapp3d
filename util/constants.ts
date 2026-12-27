import { Track } from '../types';

// Scene backgrounds. Kept as stops (not just a CSS string) so snapshots can
// repaint the same gradient behind the transparent WebGL buffer.
export type Gradient = { from: string; to: string; fromStop: number };

export const TRACKS_GRADIENT: Gradient = {
  from: '#11e8bb',
  to: '#8200c9',
  fromStop: 0,
};
export const ARTISTS_GRADIENT: Gradient = {
  from: '#2941AB',
  to: '#1ed760',
  fromStop: 0.6,
};

export const gradientCSS = ({ from, to, fromStop }: Gradient) =>
  `linear-gradient(to bottom, ${from} ${fromStop * 100}%, ${to} 100%)`;

export const TRACKS_BACKGROUND = gradientCSS(TRACKS_GRADIENT);
export const ARTISTS_BACKGROUND = gradientCSS(ARTISTS_GRADIENT);

export const satelliteTrack: Track = {
  album: {
    album_type: 'album',
    artists: [
      {
        external_urls: {
          spotify: 'https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3',
        },
        id: '6KImCVD70vtIoJWnq6nGn3',
        name: 'Harry Styles',
        images: [],
      },
    ],
    id: '5r36AJ6VOJtp00oxSkBZ5h',
    images: [
      {
        height: 640,
        url: 'https://i.scdn.co/image/ab67616d0000b2732e8ed79e177ff6011076f5f0',
        width: 640,
      },
      {
        height: 300,
        url: 'https://i.scdn.co/image/ab67616d00001e022e8ed79e177ff6011076f5f0',
        width: 300,
      },
      {
        height: 64,
        url: 'https://i.scdn.co/image/ab67616d000048512e8ed79e177ff6011076f5f0',
        width: 64,
      },
    ],
    name: "Harry's House",
    release_date: '2022-05-20',
  },
  artists: [
    {
      external_urls: {
        spotify: 'https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3',
      },
      id: '6KImCVD70vtIoJWnq6nGn3',
      name: 'Harry Styles',
      images: [],
    },
  ],
  id: '0rzaRSujxA0bKyjJl6vHYq',

  name: 'Satellite',
  preview_url:
    'https://p.scdn.co/mp3-preview/5612de881ffc72dce29adc6338ec1087564dd546?cid=774b29d4f13844c495f206cafdad9c86',
};
