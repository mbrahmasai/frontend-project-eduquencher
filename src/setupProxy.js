const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/talentlms-api',
    createProxyMiddleware({
      target: 'https://eduquencher.talentlms.com',
      changeOrigin: true,
      pathRewrite: {
        '^/talentlms-api': '/api/v1',
      },
      onProxyReq: (proxyReq, req, res) => {
        // Optionally set headers here
      },
    })
  );
};
