const express = require('express');
const router = express.Router();
const portfolioController = require('../controllers/portfolioController');

// Health check
router.get('/health', portfolioController.healthCheck);

// Portfolio endpoints
router.get('/profile', portfolioController.getProfile);
router.get('/skills', portfolioController.getSkills);
router.get('/projects', portfolioController.getProjects);
router.get('/projects/:id', portfolioController.getProjectById);
router.get('/qualifications', portfolioController.getQualifications);

// Contact form
router.post('/contact', portfolioController.submitContactForm);

module.exports = router;