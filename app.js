const express = require("express");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1 style="color:blue;">Welcome to My Website</h1>
        <p>This is the Home Page.</p>
    `);
});

app.get("/about", (req, res) => {

    const name = "KPJ31";

    res.send(`
        <h1 style="color:green;">About Page</h1>
        <p>Hello, my name is <b>${name}</b>.</p>
    `);

});

app.get("/contact", (req, res) => {

    res.send(`
        <h1 style="color:red;">Contact Page</h1>
        <p>Email: kpjana31@gmail.com</p>
    `);

});

app.get("/profile", (req, res) => {

    const name = req.query.name || "Guest";
    const age = req.query.age || "Unknown";

    res.send(`
        <h1 style="color:purple;">Profile Page</h1>
        <p>Name: ${name}</p>
        <p>Age: ${age}</p>
    `);

});

app.get("/product", (req, res) => {

    const product = req.query.name || "Wireless Earbuds";
    const price = req.query.price || "Rs. 2000";

    res.send(`
        <h1 style="color:orange;">Product Page</h1>
        <p>Product: ${product}</p>
        <p>Price: ${price}</p>
    `);

});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});