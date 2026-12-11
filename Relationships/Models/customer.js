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

// order model
const Order = mongoose.model("Order",orderSchema);
// customer model
const Customer = mongoose.model("Customer",customerSchema);

const addCustomers = async() =>{
    let cust1 = new Customer({
        name: "Pearl V Puri",
    });

    let order1 = await Order.findOne({item: "Chips"});
    let order2 = await Order.findOne({item: "Coffee"});

    cust1.orders.push(order1);
    cust1.orders.push(order2);

    let result = await cust1.save();
    console.log(result);
};

addCustomers();

// const addOrders = async() =>{
//     let res = await Order.insertMany([
//         { item:"Samosa",price:25},
//         { item:"Chips",price:10},
//         { item:"Coffee",price:35}
//     ]);
//     console.log(res);
// };

// addOrders();

