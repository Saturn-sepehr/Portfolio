/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "Portfolio";

const basePath = isGithubPages ? `/${repoName}` : "";

const nextConfig = {
  reactCompiler: true,


  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  ...(isGithubPages
    ? {

        output: "export",

        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {

        cacheComponents: true,
        partialPrefetching: true,
      }),
};

export default nextConfig;
