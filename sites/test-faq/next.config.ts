import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Cloudflare Pages 정적 배포 (Vercel 402, D-239) — 빌드 결과는 out/
  output: "export",
};

export default nextConfig;
