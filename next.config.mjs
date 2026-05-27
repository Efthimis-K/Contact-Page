/** @type {import('next').NextConfig} */
const nextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
