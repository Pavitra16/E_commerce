const mongoose = require('mongoose');
const Product = require('./models/Product');



const products=[
    {
        name: "Gold Plated Rings",
        img: "https://images.unsplash.com/photo-1688274825262-aeb64a0f663b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fHJpbmdzJTIwZm9yJTIwZ2lybHN8ZW58MHx8MHx8fDA%3D",
        price: 350,
        desc: "Gold plated, set of 3 rings"
    },
    {
        name: "Silver Hoops",
        img: "https://media.istockphoto.com/id/184287115/photo/silver-hoop-earrings-on-a-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=Cle78HBRAfSy6tTZAjWWt1_KLFfPmd7v_q31FF2TRaw=",
        price: 250,
        desc: "Silver hooped earings"
    },
    {
        name: "Butterfly pendant",
        img: "https://media.istockphoto.com/id/1084103224/photo/silver-butterfly-fashion-jewelry-with-rhinestones.webp?a=1&b=1&s=612x612&w=0&k=20&c=5uTEY6CzIAnd7bqlWHSol63Gn2A7o0tXYVvX02l3QSs=",
        price: 150,
        desc: "Butterfly pendant with thin silver chain"
    },
    {
        name: "Bracelet",
        img:"https://images.unsplash.com/photo-1731406322274-fb018de6fa97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z29sZCUyMHBsYXRlZCUyMGJyYWNlbGV0c3xlbnwwfHwwfHx8MA%3D%3D" ,
        price: 300,
        desc: "Double chain bracelet for girls"
    },
    {
        name: "Peacock Feather Earings",
        img: "https://images.unsplash.com/photo-1701450723521-788008974862?q=80&w=551&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 200,
        desc: "Peacock feather earings"
    }
];

async function seedDB(){
   await Product.insertMany(products);
    console.log("data seeded successfully!!!!")
}

module.exports=seedDB;