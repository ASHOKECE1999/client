import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    // Prevents Next.js from aggressively loading all modules into memory on startup
    preloadEntriesOnStart: false, 
    
    // If you are on Next.js 15+, this reduces max memory usage during compilation
    webpackMemoryOptimizations: true, 
  },
};

export default nextConfig;
