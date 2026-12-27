import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  redirects() {
    // Home is the component overview.
    return [{ source: "/components", destination: "/", permanent: false }]
  },
}

export default nextConfig
