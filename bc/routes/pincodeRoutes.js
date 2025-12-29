const express = require('express');
const router = express.Router();
const pincodeController = require('../controllers/pincodeController');

// Create a new pincode
router.post('/', pincodeController.createPincode);

// Get all pincodes
router.get('/', pincodeController.getAllPincodes);

// Get single pincode
router.get('/:pincode', pincodeController.getPincodeByCode);

// Update pincode
router.put('/:pincode', pincodeController.updatePincode);

// Delete pincode
router.delete('/:pincode', pincodeController.deletePincode);

module.exports = router;