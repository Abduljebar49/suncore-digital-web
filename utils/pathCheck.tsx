const isAllowedPath = (pathname: string): boolean => {
  const staticPaths = ['/', '/products', '/checkout'];

  if (staticPaths.includes(pathname)) return true;

  // Matches /products/[dynamic-id]
  if (/^\/products\/[\w-]+$/.test(pathname)) return true;

  return false;
}

export default isAllowedPath;