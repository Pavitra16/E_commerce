const express=require('express');
const path=require('path');
const app=express();
const mongoose = require('mongoose');
const ejsmate=require('ejs-mate')
const methodOverride=require('method-override')
mongoose.connect('mongodb://127.0.0.1:27017/e-commerce')


.then(()=>{
    console.log("DB Connected Successfully!!!!")
})
.catch((err)=>{
    console.log("DB not connected");
    console.log(err);
})

const seedDB=require('./seed');
const productRoutes=require('./routes/product');
const reviewRoutes=require('./routes/review');

app.engine('ejs',ejsmate);
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'))


//seed the data once...run the file once and then comment this function
//seedDB();

//use the routes
app.use('/', productRoutes);
app.use('/', reviewRoutes);

console.log("request sent")
app.listen(8080,()=>{console.log("Server connected at 8080")});
