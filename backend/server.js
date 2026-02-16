const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/pizza", {
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(() => {
    console.log("connected to mongodb");
})
.catch((err) => {
    console.error(err);
});

const ItemSchema = new mongoose.Schema({
    id:String,
    type:String,
    price:Number,
    name:String,
    image:String,
    description:String,
    ingredients:[{
        id:String,
        iname:String
    }],
    topping:[{
        id:String,
        tname:String,
        price:Number,
    }]
});

const Item = mongoose.model("item", ItemSchema);

const ToppingSchema = new mongoose.Schema({
    id:String,
    tname:String,
    price:Number,
    image:String,
});

const Topping = mongoose.model("topping", ToppingSchema);

app.get("/items", async(req, res) => {
    try {
        let items = await Item.find();
        res.send(items);
    } catch(err) {
        res.send("error fetching");
        console.error(err);
    }
});

app.get("/toppings", async(req, res) => {
    try {
        let toppings = await Topping.find();
        res.send(toppings);
    } catch(err) {
        res.send("error fetching");
        console.error(err);
    }
});

app.listen(3000, () => {
    console.log("running at http://localhost:3000");
});

// one time run functions for initial db data insertion
// {
//     let items = require("./items.json");
    
//     async function loadItems() {
//         for (let item of items) {
//             let itemModel = new Item(item);
//             await itemModel.save();
//         }
//     }
//     loadItems();

//     let toppings = require("./toppings.json");

//     async function loadToppings() {
//         for (let topping of toppings) {
//             let toppingModel = new Topping(topping);
//             await toppingModel.save();
//         }
//     }
//     loadToppings();
// }