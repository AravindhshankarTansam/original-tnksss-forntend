/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",     // static export for Hostinger
  images: {
    unoptimized: true,  // disable image optimization
  },
  trailingSlash: true,  // ensures /about/ instead of /about
  // assetPrefix: "/",  // ✅ default, safe for root hosting
};

module.exports = nextConfig;
