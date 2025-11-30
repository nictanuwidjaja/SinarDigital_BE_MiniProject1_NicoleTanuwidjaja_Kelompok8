import express from "express";
import fs from "fs";

const app = express();
const port = process.env.PORT || 3000;
const products = await import("./products.json", { assert: {type: "json"}}).then(module => module.default);

app.use(express.json())

app.post("/product", (req,res) =>{
    const newID = products[products.length - 1].id
    const newProduct = Object.assign({id: newId}, req.body);
    products.push(newProduct);

    fs.writeFile("./products.json", JSON.stringify(products), (err, data) =>{
        if(err) return res.json(err);
        return res.json({Message: "Berhasil create"})
    })
})

app.get("/product", (req, res) =>{
    return res.json(products);
})

app.put("/product/:id", (req,res) => {
    const existingId = Number(req.params.id);
    const index = products.filter(products => products.id == existingId);
    products.splice(index, 1, {...req.body})

    fs.writeFile("./products.json", JSON.stringify(products), (err, data) =>{
        if(err) return res.json(err);
        return res.json({Message: "Berhasil edit"})
    })
})

app.delete("/product/:id", (req,res) => {
    const existingId = Number(req.params.id);
    const filtered = products.filter(products => products.id == existingId);

    fs.writeFile("./products.json", JSON.stringify(products), (err, data) =>{
        if(err) return res.json(err);
        return res.json({Message: `Berhasil delete ${filtered}`})
    })
})

app.listen(port, () => {
    console.log(`server lagi jalan di http://localhost:${port}`);
})