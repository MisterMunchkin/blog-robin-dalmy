// Cloudflare Web Analytics for the production blog only.
module.exports = function cloudflareAnalytics() {
  return {
    name: 'cloudflare-web-analytics',
    injectHtmlTags() {
      const token = process.env.CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim();
      if (
        process.env.CONTEXT !== 'production' ||
        process.env.URL !== 'https://blog.robindalmy.com' ||
        !token || !/^[a-f0-9]{32}$/i.test(token)
      ) {
        return {};
      }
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
  };
};
