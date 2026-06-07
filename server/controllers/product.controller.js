const path = require('path');
const {ReadFile, WriteFile} = require('../utils/utils.js');

const FILE_PATH = path.join(__dirname, '../databases/products.json');

const getAll = (req, res) => {
    return res.json(ReadFile(FILE_PATH))
}

const getUserProducts = (req, res) => {
    const sellerId = req.params.sellerId;
    const products = ReadFile(FILE_PATH);

    const userProducts = products.filter(p => p.sellerId === sellerId)
    return res.json(userProducts);
}

const search = (req, res) => {
    const q = (req.query.q || "").toLowerCase()
    const products = ReadFile(FILE_PATH);

    return res.json(products.filter(p => p.name.toLowerCase().includes(q)))
}

const create = (req, res) => {
    const products = ReadFile(FILE_PATH);

    const newProduct = {
        id: Date.now(),
        ...req.body
    }

    products.push(newProduct);
    WriteFile(FILE_PATH, products);

    return res.json(newProduct);
}

const remove = (req, res) => {
    const products = ReadFile(FILE_PATH);

    const product = products.find(p => p.id === parseInt(req.params.id))

    if (!product) {
        return res.status(404).json({message: "Product not found!"})
    }

    const { sellerId } = req.body

    if (product.sellerId !== sellerId) {
        return res.status(401).json({message: "You are not authorized to delete this product!"})
    }

    const newProducts = products.filter(p => p.id !== parseInt(req.params.id))

    WriteFile(FILE_PATH, newProducts);
    return res.json({message: "Product removed successfully!"});
}

module.exports = {
    getAll,
    getUserProducts,
    search,
    create,
    remove
}