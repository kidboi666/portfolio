import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    return [
      {
        source: "/portfolio/flutter",
        destination: "/portfolio/react-native/parae",
        permanent: true,
      },
      {
        source: "/portfolio/flutter/moodlog",
        destination: "/portfolio/react-native/parae",
        permanent: true,
      },
      {
        source: "/portfolio/web/mogazoa",
        destination: "/portfolio",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
