export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050510',         // Neon Mode Hintergrund
        panel: '#0f0f17',      // Panels / Bars
        border: '#2a2a40',     // dezente Linien
        textMain: '#ffffff',   // Haupttext auf dunkel
        accent: '#ff00aa',     // Magenta / LJV
        accentSoft: '#66ccff', // Cyan / LJV
        lightBg: '#ffffff',
        lightText: '#000000'
      },
      fontFamily: {
        ui: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Inter"',
          'Roboto',
          '"Segoe UI"',
          'sans-serif'
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace'
        ]
      }
    }
  },
  plugins: []
};

