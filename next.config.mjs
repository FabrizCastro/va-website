/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  allowedDevOrigins: ["10.212.134.155"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
