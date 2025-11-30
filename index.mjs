import express from 'express'
import products from "./products.json" with { type: "json" };

const app = express()

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Running on Port ${PORT}`);
})