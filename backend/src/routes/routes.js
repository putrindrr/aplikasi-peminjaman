const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');
const sewaController = require('../controllers/sewaController');

// User routes
router.get('/users', userController.index);
router.post('/login', userController.login);
router.post('/users', userController.storeUser);
router.get('/users/:id', userController.showUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.destroyUser);

// Sewa routes
router.get('/sewa', sewaController.index);
router.post('/sewa', sewaController.store);
router.get('/sewa/pending', sewaController.getPending);
router.get('/sewa/my-pengajuan', sewaController.getMyPengajuan);
router.get('/sewa/:id', sewaController.show);
router.put('/sewa/:id', sewaController.update);
router.delete('/sewa/:id', sewaController.destroy);
router.post('/sewa/:id/approve', sewaController.approve);
router.post('/sewa/:id/reject', sewaController.reject);


module.exports = router;
