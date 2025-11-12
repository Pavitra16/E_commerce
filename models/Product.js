const mongoose=require('mongoose');

//schema
 const productSchema=new mongoose.Schema({
   name: {
    type:String,
    trim: true,
    required:true
   } ,
   img: {
    type: String,
    trim: true,
   // default: ''
   },
   price: {
    type:Number,
    required:true,
    min:0
   } ,
   desc:{
    type: String,
    trim: true
   } ,
   reviews:[
    {
      type:mongoose.Schema.Types.ObjectId,
      ref:'Review'
    }
   ]
 })

productSchema.post('findOneAndDelete', async function(product){
  if(product.reviews.length>0) {
    await Review.deleteMany({_id:{$in:product.reviews}})
  }
})

//collection/model
const Product = mongoose.model('Product',productSchema);

//export to use this module in other files also
module.exports=Product;