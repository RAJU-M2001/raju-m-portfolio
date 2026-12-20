// /**
//  * Builds a URL for a file in the `public/` folder that also works when the
//  * site is deployed under a sub-path (Vite's `base` option).
//  *
//  *   assetPath('images/profile/portrait.webp') → '/images/profile/portrait.webp'
//  */
export function assetPath(path) {
  return `${import.meta.env.BASE_URL}${path}`
}



/**
 * Builds a URL for files inside the public folder.
 * Supports GitHub Pages sub-path deployment.
 *
 * Example:
 * assetPath('images/profile/portrait.webp')
 *
 * GitHub Pages:
 * /raju-m-portfolio/images/profile/portrait.webp
 */
// export function assetPath(path) {
//   const cleanPath = path.replace(/^\/+/, '')
//   return `${import.meta.env.BASE_URL}${cleanPath}`
// }
