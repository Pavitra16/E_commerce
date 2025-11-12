const express=require('express');
const router=express.Router();
const Review=require('../models/Review');
const Product=require('../models/Product');
const {validateReview}=require('../middleware');


router.post('/products/:id/review', validateReview,async(req,res)=>{
    let {id}=req.params;
    let {rating,comment}=req.body
    //get the product
    let product=await Product.findById(id);
    //create the review
    let review=new Review({rating,comment});

    //add the created review in the reviews array of the found product
    product.reviews.push(review);

    //save the product(after adding the review) and the review in the db
    await product.save();
    await review.save();
    res.redirect(`/products/${id}`)
})
module.exports=router;
