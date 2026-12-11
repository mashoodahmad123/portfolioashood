// Static export: GitHub Pages par seedha host ho jata hai
const basePath = process.env.BASE_PATH || '';
export default {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};
