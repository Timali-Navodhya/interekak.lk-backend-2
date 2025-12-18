// routes/aiRoutes.js
const express = require('express');
const { getResumeSuggestions } = require('../controllers/aiController');
// If you want only logged-in students to use this, uncomment the next line
// const authMiddleware = require('../middleware/auth'); 
const router = express.Router();

// Define the POST endpoint for getting suggestions
// If using authMiddleware: router.post('/suggest-resume', authMiddleware, getResumeSuggestions);
router.post('/suggest-resume', getResumeSuggestions); // Public for now

module.exports = router;