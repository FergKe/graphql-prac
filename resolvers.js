
import Product from "./models/productModel.js"
import Order from "./models/orderModel.js"

const root = {
    getAllProducts: async () => {
        const products = await Product.find();
        return products;
    },
    getProduct: async ({id}) => {
        const product = await Product.findById(id);
        return product;
    },
    createProduct: async ({productName, price})  => {
        const product = await Product.create({
            productName: productName,
            price: price
        });
        return product
    },
    updateProduct: async ({id, productName, price})  => {
        const product = await Product.findByIdAndUpdate(id, {productName, price}, {new: true});
        return product
    },
    deleteProduct: async({id}) => {
        return await Product.findByIdAndDelete(id);
    },
    getAllOrders: async () => {
        const orders = await Order.find();
        return orders;
    },
    getOrder: async ({id}) => {
        const order = await Order.findById(id);
        return order;
    },
    createOrder: async ({products, total})  => {
        const order = await Order.create({
            products: products,
            total: total
        });
        return order;
    },
    deleteOrder: async ({id}) => {
        return await Order.findByIdAndDelete(id);
    },
    updateOrder: async ({id, products, total})  => {
        return await Order.findByIdAndUpdate(id, {products, total}, {new: true});
    }
}

export default root;