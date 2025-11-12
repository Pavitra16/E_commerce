const express=require('express');
const Product=require('../models/Product');
const Review=require('../models/Review');
const router=express.Router();
const {validateProduct}=require('../middleware')

//to show all the products
router.get('/products',validateProduct,async (req,res)=>{
    try{
    let products= await Product.find();
    
    res.render('Product/index',{products});
    }
    catch(e){
        res.status(500).render('error',{err:e.message});
    }
});

//to show the form to add new product
router.get('/product/new',async(req,res)=>{
    try{

    res.render('Product/new')
    }
    catch(e){
        res.status(500).render('error',{err:e.message});
    }
})

//to actually add the product
router.post('/products', validateProduct,async(req,res)=>{
    try{
    let {name, img,price,desc}=req.body;
    await Product.create({name,img,price,desc});
    res.redirect('/products')
    }
    catch(e){
        res.status(500).render('error',{err:e.message});
    }
})

//display a partcular product
router.get('/products/:id',async(req,res)=>{
    try{

    let {id}=req.params;
   let foundproduct=await Product.findById(id).populate('reviews');
   res.render('Product/show',{foundproduct});
    }
   catch(e){
        res.status(500).render('error',{err:e.message});
    }
})

//edit a particular product
router.get('/products/:id/edit',async(req,res)=>{
    try{ 
     let {id} = req.params;
    let foundproduct=await Product.findById(id);
    res.render('Product/edit',{foundproduct})
    }
    catch(e){
        res.status(500).render('error',{err:e.message});
    }
})

//update the product in the db
router.patch('/products/:id',validateProduct, async(req,res)=>{
    try{
    let {id}=req.params;
    let {name, img, price,desc}=req.body;
    await Product.findByIdAndUpdate(id,{name,img,price,desc});
    res.redirect(`/products/${id}`);
}
    catch(e){
        res.status(500).render('error',{err:e.message});
    }
})

//delete the product and its reviews
router.delete('/products/:id',async(req,res)=>{
    try{
    let {id}=req.params
    let prod=await Product.findById(id);
    // for(let item of prod.reviews){
    //     await Review.findByIdAndDelete(item)
    // }
    await Product.findByIdAndDelete(id);
    res.redirect('/products')
}
    catch(e){
        res.status(500).render('error',{err:e.message});
    }
})
module.exports=router;