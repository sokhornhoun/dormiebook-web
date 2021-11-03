export default {
  hideBadge: false, // process.env.RECAPTCHA_HIDE_BADGE,
  siteKey: process.env.RECAPTCHA_SITE_KEY,
  version: 2, // process.env.RECAPTCHA_VERSION,
  size: 'compact', // Size: 'compact', 'normal', 'invisible' (v2)
  language: process.env.RECAPTCHA_LANG || 'en',
}
