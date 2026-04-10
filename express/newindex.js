const express = require('express')
// or when package.json file has type common js then require used otherwise module type then use import
// import express from "express"

const app = express()

app.use(express.json())

app.get('/menu', (req, res) => res.json({
    items: ['thali', 'biryani']
}))

// app.post('/order', (req, res) => {
//     res.status(200).json({
//         status: 'received',
//         order: req.body
//     })

// })


app.post("/order", myfun);
const myfun = (req, res) => {
    let order = req.body
    res.status(200).json({
        status: 'received',
        order: req.body
    })

}
