module.exports = {
  purge: ['./app/**/*.tsx'],
  darkMode: false,
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '100%',
          },
        },
      }
    },
  },
  variants: {},
  plugins: [require('@tailwindcss/typography')],
};
