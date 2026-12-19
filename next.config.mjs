/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // 정적 사이트 생성
  trailingSlash: true, // /ko → /ko/index.html
  images: {
    unoptimized: true  // 정적 export 라 이미지 최적화 서버가 없다
  },
  // 경로 별칭은 tsconfig.json에서 관리
}

export default nextConfig
