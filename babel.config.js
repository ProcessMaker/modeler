module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
  ],
  plugins: process.env.NODE_ENV === 'test' ? ['istanbul'] : [],
  sourceType: 'unambiguous',
};
