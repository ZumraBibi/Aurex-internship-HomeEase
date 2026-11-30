const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
} = require('../controllers/bookingController');
const { protect, admin, adminOrProvider } = require('../middleware/authMiddleware');

router.route('/').post(protect, createBooking).get(protect, adminOrProvider, getAllBookings);
router.get('/my', protect, getMyBookings);
router.put('/:id', protect, updateBookingStatus);

module.exports = router;
