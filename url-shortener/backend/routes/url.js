const express = require('express');
const router = express.Router();
const {
  shortenUrl,
  redirectToOriginalUrl,
} = require('../controllers/urlController');

router.post('/api/shorten', shortenUrl);
router.get('/:shortCode', redirectToOriginalUrl);

module.exports = router;
