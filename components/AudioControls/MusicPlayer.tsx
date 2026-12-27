import { useAudio } from "../../lib/hooks/AudioPlayer";

const MusicPlayer = () => {
  const { volume, changeVolume, pauseSong, resumeSong, status } = useAudio();

  return (
    <div className="child:cursor-pointer absolute w-full text-center"></div>
  );
};

export default MusicPlayer;
