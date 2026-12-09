const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function isActivePath(pathname, href) {
  if (!pathname) return false;
  const normalize = (path) => {
    // usePathname() already strips basePath on the client, but the
    // prerendered HTML can still include it. Handle both.
    if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) {
      path = path.slice(basePath.length) || "/";
    }
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
  };
  return normalize(pathname) === normalize(href);
}
