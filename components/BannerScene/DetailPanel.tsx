import React from 'react';

export type DetailField = { label: string; value: string };

interface DetailPanelProps {
  title: string;
  subtitle?: string;
  imageURL?: string;
  fields?: DetailField[];
  spotifyURL?: string;
  onClose: () => void;
  children?: React.ReactNode;
}

// HTML overlay — deliberately outside the R3F tree.
const DetailPanel = ({
  title,
  subtitle,
  imageURL,
  fields = [],
  spotifyURL,
  onClose,
  children,
}: DetailPanelProps) => (
  <div className='absolute right-4 top-4 z-20 w-64 rounded-lg bg-black/80 p-4 text-white backdrop-blur'>
    <button
      onClick={onClose}
      aria-label='Close details'
      className='absolute right-2 top-1 cursor-pointer text-lg leading-none text-white/60 hover:text-white'
    >
      ×
    </button>

    {imageURL && (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageURL}
        alt={title}
        className='mb-3 aspect-square w-full rounded object-cover'
      />
    )}

    <h3 className='pr-4 text-sm font-bold'>{title}</h3>
    {subtitle && <p className='text-xs text-white/70'>{subtitle}</p>}

    {fields.length > 0 && (
      <dl className='mt-3 space-y-1 text-xs'>
        {fields.map(({ label, value }) => (
          <div key={label} className='flex justify-between gap-2'>
            <dt className='text-white/50'>{label}</dt>
            <dd className='text-right'>{value}</dd>
          </div>
        ))}
      </dl>
    )}

    {children}

    {spotifyURL && (
      <a
        href={spotifyURL}
        target='_blank'
        rel='noreferrer'
        className='mt-3 block rounded-full bg-[#1ed760] px-3 py-1.5 text-center text-xs font-bold text-black'
      >
        Open in Spotify
      </a>
    )}
  </div>
);

export default DetailPanel;
