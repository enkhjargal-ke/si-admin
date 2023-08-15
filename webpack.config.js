const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const withReport = process.env.npm_config_withReport ? true : false;

module.exports = {
   module: {
      rules: [
         {
            test: /\.svg$/i,
            issuer: /\.[jt]sx?$/,
            use: [{ loader: '@svgr/webpack', options: { icon: true } }],
         },
      ],
      plugins: [].concat(withReport ? [new BundleAnalyzerPlugin()] : []),
   },
};
