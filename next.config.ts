import type { NextConfig } from "next";

// GitHub Pages는 yhr415.github.io/WebPortfolio 처럼 저장소 이름 아래에 올라가서,
// 배포 빌드(GitHub Actions)에서만 경로 앞에 /WebPortfolio 를 붙임. 로컬 개발은 그대로.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // npm run build 시 out/ 폴더에 정적 사이트(HTML) 생성
  basePath,
  images: {
    unoptimized: true, // 정적 사이트에서는 Next.js 이미지 최적화 서버를 쓸 수 없음
  },
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents / partialPrefetching 은 정적 내보내기(output: "export")와 함께 쓸 수 없어서 끔
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
