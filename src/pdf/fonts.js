import { Font } from '@react-pdf/renderer';

Font.register({
  family: 'BarlowCondensed',
  fonts: [
    {
      src: 'https://cdn.jsdelivr.net/npm/@fontsource/barlow-condensed@5/files/barlow-condensed-latin-400-normal.woff',
      fontWeight: 400,
    },
    {
      src: 'https://cdn.jsdelivr.net/npm/@fontsource/barlow-condensed@5/files/barlow-condensed-latin-700-normal.woff',
      fontWeight: 700,
    },
    {
      src: 'https://cdn.jsdelivr.net/npm/@fontsource/barlow-condensed@5/files/barlow-condensed-latin-900-normal.woff',
      fontWeight: 900,
    },
  ],
});

// Prevent hyphenation
Font.registerHyphenationCallback((word) => [word]);
