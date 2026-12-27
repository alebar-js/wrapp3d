import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion-3d';
import { BannerCanvas } from '../BannerCanvas';
import { TimeRangeBar } from '../LayoutButtonBar';
import AudioControls from '../AudioControls';
import { getVariants } from '../../lib/layouts';
import { LayoutName, TimeRange } from '../../types';
import { Gradient } from '../../util/constants';

const LAYOUT_NAMES: LayoutName[] = ['helix', 'grid', 'sphere'];

interface BannerSceneProps<T extends { id?: string }> {
  items: T[];
  loading: boolean;
  background: string;
  renderBanner: (item: T, select: () => void) => React.ReactNode;
  /** Details for the clicked item, rendered as an HTML overlay. */
  renderDetail?: (item: T, close: () => void) => React.ReactNode;
  error?: string | null;
  onRetry?: () => void;
  timeRange?: TimeRange;
  onTimeRangeChange?: (timeRange: TimeRange) => void;
  legend?: { label: string; color: string }[];
  snapshotName?: string;
  /** Repainted behind the canvas when saving an image. */
  snapshotGradient?: Gradient;
  children?: React.ReactNode;
}

const BannerScene = <T extends { id?: string }>({
  items,
  loading,
  background,
  renderBanner,
  renderDetail,
  error,
  onRetry,
  timeRange,
  onTimeRangeChange,
  legend,
  snapshotName = 'wrapp3d',
  snapshotGradient,
  children,
}: BannerSceneProps<T>) => {
  const [layout, setLayout] = useState<LayoutName>('helix');
  const [selected, setSelected] = useState<T | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // The page gradient is CSS on the wrapper, so the WebGL buffer alone
    // exports on transparency. Repaint it underneath.
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    if (snapshotGradient) {
      const fill = ctx.createLinearGradient(0, 0, 0, out.height);
      fill.addColorStop(snapshotGradient.fromStop, snapshotGradient.from);
      fill.addColorStop(1, snapshotGradient.to);
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, out.width, out.height);
    }
    ctx.drawImage(canvas, 0, 0);

    const link = document.createElement('a');
    link.download = `${snapshotName}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      style={{ background }}
      className='relative h-[calc(100vh-65px)] w-full'
    >
      {onTimeRangeChange && timeRange && (
        <div className='absolute left-0 right-0 top-2 z-20'>
          <TimeRangeBar selected={timeRange} onChange={onTimeRangeChange} />
        </div>
      )}

      {loading && (
        <div className='pointer-events-none absolute inset-0 z-10 flex items-center justify-center'>
          <span className='font-bold text-white'>Loading&hellip;</span>
        </div>
      )}

      {error && (
        <div className='absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 text-white'>
          <span className='font-bold'>{error}</span>
          {onRetry && (
            <button
              onClick={onRetry}
              className='rounded-full bg-white px-4 py-1.5 text-sm font-bold text-black'
            >
              Try again
            </button>
          )}
        </div>
      )}

      {selected && renderDetail?.(selected, () => setSelected(null))}

      {legend && legend.length > 0 && (
        <ul className='absolute bottom-16 left-4 z-20 space-y-1 text-xs text-white'>
          {legend.map(({ label, color }) => (
            <li key={label} className='flex items-center gap-2'>
              <span
                className='inline-block h-2 w-2 rounded-full'
                style={{ background: color }}
              />
              {label}
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <button
          onClick={saveSnapshot}
          className='absolute right-4 bottom-16 z-20 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-black'
        >
          Save image
        </button>
      )}

      {children}

      <BannerCanvas
        selectedLayout={layout}
        layouts={LAYOUT_NAMES}
        onLayoutChange={(newLayout) => setLayout(newLayout)}
        onCanvasCreated={(canvas) => (canvasRef.current = canvas)}
      >
        {items.map((item, i) => (
          <motion.group
            animate={layout}
            transition={{
              ease: 'easeInOut',
              duration: Math.random() * 0.5 + 0.5,
            }}
            variants={getVariants(i, items.length)}
            // Remount when the item or its slot changes: banners hold per-item
            // state, and framer only re-reads variants when the label changes.
            key={`${items.length}-${i}-${item.id ?? ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            {renderBanner(item, () => setSelected(item))}
          </motion.group>
        ))}
      </BannerCanvas>

      <AudioControls />
    </div>
  );
};

export default BannerScene;
