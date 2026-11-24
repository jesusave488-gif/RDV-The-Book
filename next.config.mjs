/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Ouvrir l'app depuis un téléphone du même Wi-Fi (adresses du réseau local).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
