// Artists come back with a `genres` list that the UI previously discarded.
// Map the dominant genre to a stable colour so the scene reads as a map of
// taste rather than an arbitrary arrangement.

const FALLBACK_COLOR = '#ffffff';

// Spotify's genre strings are long-tail and very specific ("melodic drill",
// "chamber psych"), so match on substrings. The first match wins, so families
// whose names contain a broader keyword ("k-pop", "latin pop") must come first.
const GENRE_FAMILIES: Array<[string[], string]> = [
  [['k-pop', 'j-pop', 'c-pop'], '#ff2d95'],
  [['latin', 'reggaeton', 'salsa', 'cumbia', 'bachata'], '#ff6b35'],
  [['hip hop', 'rap', 'drill', 'trap'], '#f5a623'],
  [['r&b', 'soul', 'funk', 'motown'], '#bd10e0'],
  [['rock', 'punk', 'grunge', 'metal'], '#d0021b'],
  [['indie', 'alt', 'shoegaze', 'emo'], '#7ed321'],
  [['pop'], '#1ed760'],
  [['house', 'techno', 'edm', 'electro', 'dance', 'dubstep'], '#4a90e2'],
  [['jazz', 'blues', 'bossa'], '#f8e71c'],
  [['country', 'folk', 'americana', 'bluegrass'], '#8b572a'],
  [['classical', 'orchestra', 'opera', 'baroque'], '#9013fe'],
];

export const genreColor = (genres?: string[]): string => {
  if (!genres?.length) return FALLBACK_COLOR;

  for (const genre of genres) {
    const lower = genre.toLowerCase();
    for (const [keywords, color] of GENRE_FAMILIES) {
      if (keywords.some((keyword) => lower.includes(keyword))) return color;
    }
  }

  return FALLBACK_COLOR;
};

// The families an artist list actually uses, for a legend.
export const genreLegend = (artists: { genres?: string[] }[]) => {
  const seen = new Map<string, string>();

  artists.forEach(({ genres }) => {
    if (!genres?.length) return;
    const color = genreColor(genres);
    if (color === FALLBACK_COLOR) return;
    const label = GENRE_FAMILIES.find(([, c]) => c === color)?.[0][0];
    if (label && !seen.has(label)) seen.set(label, color);
  });

  return Array.from(seen, ([label, color]) => ({ label, color }));
};
