/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "Portfolio";

const nextConfig = {
  reactCompiler: true,

  ...(isGithubPages
    ? {
        // GitHub Pages only serves static files, so build a static export.
        output: "export",
        // Project sites are served from https://<user>.github.io/<repo>/
        basePath: `/${repoName}`,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        // Not supported with `output: "export"`.
        cacheComponents: true,
        partialPrefetching: true,
      }),
};

export default nextConfig;
z