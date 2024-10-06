/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'startup-template-sage.vercel.app',
            }
        ]
    },
    output: "standalone",
};

export default nextConfig;
