const express = require("express");

const app = express();

//query parameters
// 3000/sum?a=1&b=2
app.get("/sum", function(req, res){
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    res.json({
        answer: a+b
    })
});

//to create dynamic end points
app.get("/add/:c/:d", function(req, res){
    const c = parseInt(req.params.c);
    const d = parseInt(req.params.d);
    res.json({
        answer: a+b
    })
});


app.get("/multiply", function(req, res){
    const a = req.query.a;
    const b = req.query.b;
    res.json({
        ans: a * b
    })
});

app.get("/divide", function(req, res) {
    const a = req.query.a;
    const b = req.query.b;
    res.json({
        ans: a / b
    })

});

app.get("/subtract", function(req, res) {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    res.json({
        ans: a - b
    })
});

app.listen(3000);