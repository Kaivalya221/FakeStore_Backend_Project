
const axios=require('axios');
const Product=require('../models/Product');

exports.importProducts=async(req,res)=>{
 const data=(await axios.get('https://fakestoreapi.com/products')).data;
 const saved=await Product.insertMany(data.map(p=>({
   title:p.title,price:p.price,description:p.description,image:p.image,category:p.category
 })));
 res.json(saved);
};

exports.getProducts=async(req,res)=>{
 res.json(await Product.find());
};
