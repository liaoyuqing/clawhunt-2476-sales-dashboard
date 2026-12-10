/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // TDesign React 以 es 产物发布，交给 Next 编译以便服务端与客户端共用同一份 React 运行时。
  transpilePackages: ["tdesign-react"],
};

export default nextConfig;
