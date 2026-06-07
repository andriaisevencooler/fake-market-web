const express = require('express');
const { getAll, search, create, remove, getUserProducts } = require('../controllers/product.controller.js');

const productRouter = express.Router();

productRouter.get("/", getAll);
productRouter.get("/search", search);
productRouter.get("/seller/:sellerId", getUserProducts)
productRouter.post("/", create);
productRouter.delete("/:id", remove);

module.exports = productRouter;