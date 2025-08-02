// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  // React's Strict Mode is a development-only feature that helps identify potential problems in an application.
  reactStrictMode: true,
  // You can add other configurations here as your project grows.
  // For example, to allow images from external domains:
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: 'avatars.githubusercontent.com',
  //       port: '',
  //       pathname: '**',
  //     },
  //   ],
  // },
};

export default nextConfig;
