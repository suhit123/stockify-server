const express = require('express');
const router = express.Router();
const itemController = require('../controllers/Item');

router.post('/create', itemController.createItem);
router.get('/list', itemController.getItems);
router.delete('/delete/:id', itemController.deleteItem);
router.put('/edit/:id', itemController.editItem);
router.get('/pages', itemController.getPagesCount);
router.post('/add-bulk', itemController.addBulkItems);
exports.router = router;