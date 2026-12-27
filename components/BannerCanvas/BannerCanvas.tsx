import React from 'react';
import { LayoutButtonBar } from '../LayoutButtonBar';
import { Canvas } from '@react-three/fiber';
import { TrackballControls } from '@react-three/drei';
import { LayoutName } from '../../types';

interface BannerCanvasProps {
  children?: React.ReactNode;
  onLayoutChange?: (layout: LayoutName) => void;
  layouts?: LayoutName[];
  selectedLayout: LayoutName;
  onCanvasCreated?: (canvas: HTMLCanvasElement) => void;
}

const BannerCanvas = ({
  children,
  onLayoutChange,
  layouts,
  selectedLayout,
  onCanvasCreated,
}: BannerCanvasProps) => {
  return (
    <div className='w-full h-[calc(100vh-65px)]'>
      {onLayoutChange && layouts && (
        <LayoutButtonBar
          selectedLayout={selectedLayout}
          layouts={layouts}
          onLayoutChange={onLayoutChange}
        />
      )}
      <Canvas
        camera={{ position: [0, 10, 20] }}
        // Required for toDataURL(): without it the buffer is cleared before
        // a snapshot can read it.
        gl={{ preserveDrawingBuffer: true }}
        onCreated={({ gl }) => onCanvasCreated?.(gl.domElement)}
      >
        <TrackballControls rotateSpeed={4} />
        {children}
      </Canvas>
    </div>
  );
};

export default BannerCanvas;
