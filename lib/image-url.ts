/**
 * Ask Cloudinary for a resized, compressed copy of an uploaded image
 * (WebP/AVIF at an automatic quality) instead of the original upload,
 * which can be several megabytes. Other URLs are returned unchanged.
 */
export function optimizedImage(url: string | undefined | null, width = 800): string {
  if (!url) return "";
  const marker = "/image/upload/";
  if (!url.includes("res.cloudinary.com") || !url.includes(marker)) return url;
  const [before, after] = url.split(marker);
  // Leave URLs that already carry a transformation alone.
  if (/^[a-z]{1,3}_[^/]+\//.test(after)) return url;
  return `${before}${marker}f_auto,q_auto,w_${width},c_limit/${after}`;
}
