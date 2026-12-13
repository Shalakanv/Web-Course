const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
    .then(()=> console.log("Database connected successfully"))
    .catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

// order schema
const orderSchema = new Schema({
    item: String,
    price :Number,
});

// Customer schema
const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Order",
        },
    ],
});

// customerSchema.pre("findOneAndDelete", async()=>{
//     console.log("Pre MIDDLEWARE");
// });

customerSchema.post("findOneAndDelete", async(data)=>{
    if(data.orders.length){ 
        let res = await Order.deleteMany({_id: {$in: data.orders}});
        console.log(res);
    }
});


// order model
const Order = mongoose.model("Order",orderSchema);
// customer model
const Customer = mongoose.model("Customer",customerSchema);

const addCustomers = async() =>{
    let cust2 = new Customer({
        name: "Allu Arjun",
    });

    let order = new Order({
        item: "Burger",
        price: 250,
    });
    
    cust2.orders.push(order);

    await order.save();
    await cust2.save();
    
    console.log("Added new customer");
};

const delCust = async()=>{
    let data = await Customer.findByIdAndDelete('6b1ed698e34fea657215f316');
    console.log(data);
}

// addCustomers();
delCust();

// const addOrders = async() =>{
//     let res = await Order.insertMany([
//         { item:"Samosa",price:25},
//         { item:"Chips",price:10},
//         { item:"Coffee",price:35}
//     ]);
//     console.log(res);
// };

// addOrders();

