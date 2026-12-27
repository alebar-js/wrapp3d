import { Suspense, useState, useMemo } from 'react';
import { Track } from '../../types';
import * as THREE from 'three';
import { motion } from 'framer-motion-3d';
import { Center, Text } from '@react-three/drei';
import { ThreeEvent, useLoader } from '@react-three/fiber';
import { useAudio } from '../../lib/hooks/AudioPlayer';
import ArtworkBoundary from './ArtworkBoundary';

type TrackBannerProps = {
  topText: string;
  bottomText: string;
  /** Missing or unloadable artwork falls back to a plain box. */
  imageURL?: string;
  audioSource?: string;
  textOn: 'always' | 'hover' | 'click';
  getAudioCallback?: () => Promise<Track>;
  /** Edge colour, used to tint banners by genre. */
  accentColor?: string;
  /** No preview available — dim it and ignore play clicks. */
  disabled?: boolean;
  onSelect?: () => void;
};

type BannerBoxProps = Omit<TrackBannerProps, 'imageURL'> & {
  texture: THREE.Texture | null;
};

const ACTIVE_COLOR = '#1ed760';
const NO_ARTWORK_COLOR = '#333333';

const BannerBox = ({
  topText,
  bottomText,
  texture,
  audioSource,
  textOn,
  getAudioCallback,
  accentColor = '#ffffff',
  disabled = false,
  onSelect,
}: BannerBoxProps) => {
  const { setSong, pauseSong, currentSource, status, resumeSong } = useAudio();
  const [clicked, click] = useState(false);
  const [hovered, hover] = useState(false);
  // Artist banners only learn their preview URL after the click fetch.
  const [fetchedSource, setFetchedSource] = useState('');

  const source = audioSource || fetchedSource;
  const isActive = !!source && currentSource === source;

  // Rebuilding six materials on every render allocated GPU state for nothing.
  const materials = useMemo(() => {
    const edge = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isActive ? ACTIVE_COLOR : accentColor),
      transparent: disabled,
      opacity: disabled ? 0.35 : 1,
    });
    const face = new THREE.MeshBasicMaterial({
      map: texture,
      color: texture ? 0xffffff : NO_ARTWORK_COLOR,
      transparent: disabled,
      opacity: disabled ? 0.35 : 1,
    });
    return [edge, edge, edge, edge, face, face];
  }, [texture, accentColor, disabled, isActive]);

  const variants = {
    hover: { scale: 1.2 },
    rest: { scale: isActive ? 1.1 : 1 },
  };

  const handleClick = async (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    click(true);
    onSelect?.();
    if (disabled) return;

    if (isActive) {
      status === 'playing' ? pauseSong() : resumeSong();
      return;
    }

    // Retrieve audio from Spotify API on click only with getAudioCallback
    if (audioSource === '' && getAudioCallback) {
      const src = await getAudioCallback().catch(() => undefined);
      // The endpoint 401s when signed out, so there may be no preview to play
      if (!src?.preview_url) return;
      setFetchedSource(src.preview_url);
      setSong(src.preview_url, src.name);
    }
    // Audio URL is received as props
    else if (audioSource) {
      setSong(audioSource, topText);
    }
  };

  const displayText =
    textOn === 'always' ||
    (textOn === 'hover' && hovered) ||
    (textOn === 'click' && clicked);

  return (
    <motion.group>
      <motion.mesh position={[0, 1.1, 0]}>
        <meshBasicMaterial color={0xffffff} />
        {displayText && (
          <Center top right>
            <Text fontSize={0.3}>{topText}</Text>
          </Center>
        )}
      </motion.mesh>

      <motion.mesh
        animate={hovered ? 'hover' : 'rest'}
        variants={variants}
        material={materials}
        onPointerEnter={() => hover(true)}
        onPointerLeave={() => hover(false)}
        onPointerDown={(e) => handleClick(e)}
      >
        <boxGeometry args={[1.5, 1.5, 0.2]} />
      </motion.mesh>

      <motion.mesh position={[0, -0.1, 0]}>
        {displayText && (
          <Center bottom right>
            <Text fontSize={0.3}>{bottomText}</Text>
          </Center>
        )}
        <meshBasicMaterial color={0xffffff} />
      </motion.mesh>
    </motion.group>
  );
};

const ArtworkBanner = ({
  imageURL,
  ...props
}: TrackBannerProps & { imageURL: string }) => (
  <BannerBox {...props} texture={useLoader(THREE.TextureLoader, imageURL)} />
);

const TrackBanner = ({ imageURL, ...props }: TrackBannerProps) => {
  const plain = <BannerBox {...props} texture={null} />;
  if (!imageURL) return plain;

  return (
    <ArtworkBoundary key={imageURL} fallback={plain}>
      <Suspense fallback={null}>
        <ArtworkBanner {...props} imageURL={imageURL} />
      </Suspense>
    </ArtworkBoundary>
  );
};

export default TrackBanner;
