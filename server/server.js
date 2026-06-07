const express = require('express');
const cors = require('cors');

const authRouter = require('./routers/auth.router.js');
const productRouter = require('./routers/product.router.js');

const app = express();
const PORT = 3000

app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());


app.use('/api/auth', authRouter);
app.use("/api/products", productRouter);

app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));