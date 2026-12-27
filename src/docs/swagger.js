const express = require('express');
const dokumen = require('./openapi.json');

const router = express.Router();
const CDN = 'https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.36.0';

router.get('/openapi.json', (req, res) => res.json(dokumen));

// Tampilan Swagger UI diambil dari CDN supaya tidak bergantung pada file statis di Vercel
router.get('/api-docs', (req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>AirKu API - Swagger UI</title>
  <link rel="stylesheet" href="${CDN}/swagger-ui.css">
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="${CDN}/swagger-ui-bundle.js"></script>
  <script>
    window.onload = function () {
      SwaggerUIBundle({ url: '/openapi.json', dom_id: '#swagger-ui', deepLinking: true, persistAuthorization: true, validatorUrl: null });
    };
  </script>
</body>
</html>`);
});

module.exports = router;