const {appendFileSync} = require('fs');
const {join} = require('path');

// Cloudflare Web Analytics for the production blog only.
module.exports = function cloudflareAnalytics() {
  const token = process.env.CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim();
  const enabled =
    process.env.CONTEXT === 'production' &&
    process.env.URL === 'https://blog.robindalmy.com' &&
    Boolean(token && /^[a-f0-9]{32}$/i.test(token));
  return {
    name: 'cloudflare-web-analytics',
    injectHtmlTags() {
      if (!enabled) return {};
      return {
        postBodyTags: [{
          tagName: 'script',
          attributes: {
            defer: true,
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({token}),
          },
        }],
      };
    },
    postBuild({outDir}) {
      if (!enabled) return;
      // Keep Netlify's existing cache behavior while stopping the parent
      // Cloudflare zone from auto-injecting its separate analytics beacon.
      // Avoid changing headers for static media, scripts, CSS, or previews.
      const routes = ['/', '/index.html', '/blog', '/blog/*', '/404.html'];
      const rules = routes.map(path => [
        path,
        '  Cache-Control: public, max-age=0, must-revalidate, no-transform',
      ].join('\n')).join('\n\n');
      appendFileSync(join(outDir, '_headers'), '\n' + rules + '\n');
    },
  };
};
