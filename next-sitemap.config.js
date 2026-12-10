// module.exports = {
//   siteUrl: process.env.SITE_URL || '',
//   generateRobotsTxt: true,
//   generateIndexSitemap: false,
//   robotsTxtOptions: {
//     policies: [{ userAgent: '*', allow: '/' }],
//   },
// };

module.exports = {
  siteUrl: process.env.SITE_URL || 'https://www.azman.dev',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
};
