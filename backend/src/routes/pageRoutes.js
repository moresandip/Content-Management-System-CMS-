const express = require('express');
const router = express.Router();
const {
  getAllPages,
  getPageBySlug,
  getPageById,
  createPage,
  updatePage,
  deletePage
} = require('../controllers/pageController');
const protectRoute = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAllPages);
router.get('/slug/:slug', getPageBySlug);
router.get('/:id', getPageById);

// Protected Admin routes
router.post('/', protectRoute, createPage);
router.put('/:id', protectRoute, updatePage);
router.delete('/:id', protectRoute, deletePage);

module.exports = router;
