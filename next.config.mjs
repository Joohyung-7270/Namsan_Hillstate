/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    // 서버 번들에서는 native canvas 모듈을 번들링하지 않고 외부 의존성으로 둡니다.
    if (isServer) {
      config.externals = [...(config.externals || []), "canvas"];
    } else {
      // 클라이언트 번들에서는 canvas를 사용하지 않으므로 폴백 처리
      config.resolve = config.resolve || {};
      config.resolve.fallback = {
        ...(config.resolve.fallback || {}),
        canvas: false
      };
    }
    return config;
  }
};

export default nextConfig;

