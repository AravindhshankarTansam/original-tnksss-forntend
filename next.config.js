/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",     // for static hosting (Hostinger)
  images: {
    unoptimized: true,  // disables domain restrictions & optimization
  },
};

module.exports = nextConfig;
