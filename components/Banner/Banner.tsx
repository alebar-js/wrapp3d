import { useState, useMemo } from 'react';
import { useLoader } from 'react-three-fiber';
import { Track } from '../../types';
import * as THREE from 'three';
import { motion } from 'framer-motion-3d';
import { Center, Text } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { useAudio } from '../../lib/hooks/AudioPlayer';

type TrackBannerProps = {
  topText: string;
  bottomText: string;
  imageURL: string;
  audioSource?: string;
  textOn: 'always' | 'hover' | 'click';
  getAudioCallback?: () => Promise<Track>;
  /** Edge colour, used to tint banners by genre. */
  accentColor?: string;
  /** No preview available — dim it and ignore play clicks. */
  disabled?: boolean;
  onSelect?: () => void;
};

const ACTIVE_COLOR = '#1ed760';

const TrackBanner = ({
  topText,
  bottomText,
  imageURL,
  audioSource,
  textOn,
  getAudioCallback,
  accentColor = '#ffffff',
  disabled = false,
  onSelect,
}: TrackBannerProps) => {
  const { setSong, pauseSong, currentSong, status, resumeSong } = useAudio();
  const [clicked, click] = useState(false);
  const [hovered, hover] = useState(false);
  // Artist banners only learn their track title after the click fetch.
  const [playingTitle, setPlayingTitle] = useState<string>('');

  const texture = useLoader(THREE.TextureLoader, imageURL);

  const title = audioSource ? topText : playingTitle;
  const isActive = !!title && currentSong === title;

  // Rebuilding six materials on every render allocated GPU state for nothing.
  const materials = useMemo(() => {
    const edge = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isActive ? ACTIVE_COLOR : accentColor),
      transparent: disabled,
      opacity: disabled ? 0.35 : 1,
    });
    const face = new THREE.MeshBasicMaterial({
      map: texture,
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

    // Retrieve audio from Spotify API on click only with getAudioCallback
    if (audioSource === '' && getAudioCallback) {
      const src = await getAudioCallback().catch(() => undefined);
      // The endpoint 401s when signed out, so there may be no preview to play
      if (!src?.preview_url) return;
      setPlayingTitle(src.name);
      if (currentSong === src.name) {
        status === 'playing' ? pauseSong() : resumeSong();
      } else {
        setSong(src.preview_url, src.name);
      }
    }
    // Audio URL is received as props
    else {
      if (currentSong === audioSource) {
        status === 'playing' ? pauseSong() : resumeSong();
      } else audioSource && setSong(audioSource, topText);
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

export default TrackBanner;
