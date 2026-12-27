import React from 'react';
import { useAudio } from '../../lib/hooks/AudioPlayer';
import PlaySvg from '../svg/play';
import PauseSvg from '../svg/pause';

const iconStyle = {
  width: 20,
  height: 20,
  display: 'inline-block',
  margin: '0px auto 8px auto',
};

const AudioControls = () => {
  const { volume, changeVolume, pauseSong, resumeSong, status, currentSong } =
    useAudio();

  return (
    <div className='absolute bottom-0 z-20 mx-auto w-full text-center child:cursor-pointer'>
      {currentSong && (
        <div className='mx-auto mb-1 max-w-xs truncate text-xs text-white'>
          {status === 'playing' ? 'Now playing' : 'Paused'} &middot;{' '}
          <span className='font-bold'>{currentSong}</span>
        </div>
      )}
      <div className='mx-auto w-[100px]'>
        <input
          type='range'
          min={0}
          max={1}
          step={0.02}
          value={volume * 2}
          onChange={(e) => changeVolume(e.target.valueAsNumber / 2)}
        />
      </div>
      {status === 'paused' ? (
        <PlaySvg fill='#fff' onClick={resumeSong} style={iconStyle} />
      ) : (
        status === 'playing' && (
          <PauseSvg fill='#fff' onClick={pauseSong} style={iconStyle} />
        )
      )}
    </div>
  );
};

export default AudioControls;
