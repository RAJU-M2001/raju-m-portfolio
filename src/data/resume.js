import { assetPath } from '../utils/assetPath'

// To update the résumé, replace public/resume/Raju.M-CV.pdf with the
// new PDF (keep the same file name), then update `pageCount` if it changed.

export const resume = {
  url: assetPath('public/resume/Raju.M-CV.pdf'),
  // File name the visitor's browser saves the download as.
  downloadName: 'Raju.M-CV.pdf',
  pageCount: 2,
}
