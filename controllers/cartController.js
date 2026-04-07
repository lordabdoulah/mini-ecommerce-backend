cartController.js
const mongoose = require("mongoose");

const Cart = require("../models/cartModel");


const getUserCart = async ( req, res){
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.productId");
    if (!cart) {
        return res.status(404).json({ message: "Cart not found" });
    }
    res.status(200).json(cart)
}
const deleteAllProductOnCart = async (req, res)=>{
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.productId");
    if (!cart) {
        return res.status(404).json({ message: "Cart not found" });
    }
    cart.items =[]
    await cart.save()
    res.sttus(200).json( {message:"deleted"})
}
const getAllCarts = async (req, res)=>{
    const allCarts = await Cart.find().populate("items.productId")
    if (!allCarts) {
        return res.status(404).json({ message: "Cart not found" });
    }
    res.status(200).json(allCarts)
}
const deleteProductOnCart = async (req ,res)=>{
    const productId = req.body.productId
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
        return res.status(404).json({ message: "Cart not found" });
    }
    const items = cart.items.filter(item => item.productId.toString() === productId);
    if (!items || items === undefined){
        return res.status(404).json({ message: "product not found" });
    }
    cart.items = items
    await cart.save()
    res.sttus(200).json( {message:"deleted",data:items})
}
const updateProductOnCart = async ( req, res)=>{
    const {productId , plusOrMinus} = req.body
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.productId");
    if (!cart) {
        return res.status(404).json({ message: "Cart not found" });
    }
    if (!productId || !plusOrMinus || !["-","+"].includes(plusOrMinus)){
        return res.status(404).json({ message: "" });
    }
    
    const index = cart.items.findIndex(item => item.productId.toString() === productId);
    if (index === -1){
        if (plusOrMinus === "-"){
            return res.status(404).json({ message: "item not found" });
        }
        cart.items.push({ productId ,quantity: 1 })
        await cart.save();
        return res.status(201).json(cart)


    }
    if (plusOrMinus === "-"){
        if (cart.items[index].quantity < 2){
            return res.status(401).json({ message: "item quantity < 2" });
        }
        cart.items[index].quantity --
        await cart.save();
        return res.status(201).json(cart)
    }
    cart.items[index].quantity ++
    await cart.save();
    return res.status(201).json(cart)

}


module.exports ={deleteAllProductOnCart ,getAllCarts ,getUserCart ,deleteProductOnCart ,updateProductOnCart}