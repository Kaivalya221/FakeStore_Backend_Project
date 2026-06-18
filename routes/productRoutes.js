
const router=require('express').Router();
const auth=require('../middleware/auth');
const {importProducts,getProducts}=require('../controllers/productController');

router.post('/import',auth,importProducts);
router.get('/',getProducts);

module.exports=router;
