/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old address of the page Datenschutz
  redirects: async () => [{ source: "/privacy", destination: "/datenschutz#english", permanent: true }],
};

export default nextConfig;
