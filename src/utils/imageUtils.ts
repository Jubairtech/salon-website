/**
 * Utility functions for optimizing and scaling images dynamically.
 * Especially optimized for Unsplash image assets used in our Lumière Beauty Studio app.
 */

/**
 * Optimizes an Unsplash URL by adjusting target width and compression quality parameters.
 * If the URL is not from Unsplash, it is returned untouched.
 * 
 * @param url Original image URL
 * @param width Target viewport or slot width in pixels
 * @param quality Compression quality (1-100)
 */
export function getOptimizedImageUrl(url: string, width: number, quality = 80): string {
  if (!url) return '';
  if (!url.includes('images.unsplash.com')) {
    return url;
  }
  try {
    const parsedUrl = new URL(url);
    parsedUrl.searchParams.set('w', width.toString());
    parsedUrl.searchParams.set('q', quality.toString());
    if (!parsedUrl.searchParams.has('auto')) {
      parsedUrl.searchParams.set('auto', 'format');
    }
    if (!parsedUrl.searchParams.has('fit')) {
      parsedUrl.searchParams.set('fit', 'crop');
    }
    return parsedUrl.toString();
  } catch (e) {
    return url;
  }
}

/**
 * Generates a responsive srcSet string for Unsplash images to deliver appropriate 
 * image resolutions across different screen sizes (mobile, tablet, desktop, retina screens).
 * 
 * @param url Original image URL
 * @param widths Array of target widths to include in the srcSet
 * @param quality Compression quality (1-100)
 */
export function getImageSrcSet(
  url: string, 
  widths = [320, 480, 640, 768, 1024, 1280, 1600], 
  quality = 75
): string {
  if (!url || !url.includes('images.unsplash.com')) {
    return '';
  }
  return widths
    .map((w) => `${getOptimizedImageUrl(url, w, quality)} ${w}w`)
    .join(', ');
}
