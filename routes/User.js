const express = require('express');
const router = express.Router();
const userController = require('../controllers/User');
router.post('/sendOtp' , userController.generateOtp);
router.post('/register' , userController.register);
router.post('/login' , userController.login);
router.get('/checkLogin' , userController.checkLogin);
exports.router = router;
