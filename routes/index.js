const express = require('express');
const router = express.Router();

const jwtHelper = require('../config/jwtHelper');


const ctrlUser = require('../controllers/user.controller');
router.post('/register', ctrlUser.register);
router.post('/authenticate', ctrlUser.authenticate);
router.get('/userDetails',jwtHelper.verifyJwtToken, ctrlUser.userDetails);


const ctrlCompany = require('../controllers/company.controller');
router.put('/updateCompany',jwtHelper.verifyJwtToken, ctrlCompany.updateCompanyDetails);

const ctrlInventory = require('../controllers/inventory.controller')
router.get('/inventory/getProducts', jwtHelper.verifyJwtToken, ctrlInventory.getItems)
router.post('/inventory/addProduct', jwtHelper.verifyJwtToken, ctrlInventory.addItems)
router.put('/inventory/updateProduct/:id',jwtHelper.verifyJwtToken, ctrlInventory.update);
router.delete('/inventory/removeProduct/:id',jwtHelper.verifyJwtToken, ctrlInventory.delete);
router.delete('/inventory/removeAllProducts',jwtHelper.verifyJwtToken, ctrlInventory.deleteAll);

module.exports = router;
