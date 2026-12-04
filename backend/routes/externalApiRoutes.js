const express = require('express');
const router = express.Router();
const { getEducationalQuote, getStemFact } = require('../controllers/externalApiController');

router.get('/quote', getEducationalQuote);
router.get('/stem-fact', getStemFact);

module.exports = router;
