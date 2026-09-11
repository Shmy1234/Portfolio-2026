/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      // Only content-addressed artwork has long-lived caching. Changing bytes changes its URL.
      {source:'/atelier/:path*',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'},{key:'X-Content-Type-Options',value:'nosniff'}]},
      {source:'/art/atelier/manifest.json',headers:[{key:'Cache-Control',value:'no-cache'}]},
      {source:'/resume/:path*',headers:[{key:'Cache-Control',value:'public, max-age=0, must-revalidate'},{key:'X-Content-Type-Options',value:'nosniff'}]},
      {source:'/:path*',headers:[{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'SAMEORIGIN'}]},
    ];
  },
};
export default nextConfig;
