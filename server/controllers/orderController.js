const Order = require("../models/Order");


// Create Order
const createOrder = async (req, res) => {

    try {

        const {
            products,
            totalAmount,
            shippingAddress
        } = req.body;


        const order = await Order.create({

            user: req.user.id,

            products,

            totalAmount,

            shippingAddress

        });


        res.status(201).json({

            message: "Order created successfully",

            order

        });


    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// Get Orders
const getOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            user: req.user.id
        })
        .populate("products.product");


        res.status(200).json(orders);


    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



module.exports = {
    createOrder,
    getOrders
};