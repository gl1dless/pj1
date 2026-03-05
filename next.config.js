/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true }, // важно для next/image на Netlify export
};

module.exports = nextConfig;