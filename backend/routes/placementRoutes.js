const express = require('express');
const { 
  getPlacements, 
  getPlacement, 
  getPlacementByStudentId, 
  createPlacement, 
  updatePlacement, 
  deletePlacement, 
  getPlacementStats, 
  getMyPlacement 
} = require('../controllers/placementController');
const { authenticate, authorize } = require('../middleware/newAuthMiddleware');

const router = express.Router();

// Apply protection to all routes
router.use(authenticate);

// Admin, warden, and students can view placements, only admin can create/modify
router.route('/')
  .get(authorize('admin', 'warden', 'student'), getPlacements)
  .post(authorize('admin'), createPlacement);

router.get('/stats', authorize('admin', 'warden', 'student'), getPlacementStats);

router.route('/:id')
  .get(authorize('admin'), getPlacement)
  .put(authorize('admin'), updatePlacement)
  .delete(authorize('admin'), deletePlacement);

// Routes accessible to all authenticated users
router.get('/student/:studentId', getPlacementByStudentId);

// Student route to get their own placement
router.get('/me', authorize('student'), getMyPlacement);

module.exports = router;