// creating an http server
// express
const express = require("express");

const app = express();

const users = [{
    name: "John",
    kidneys: [{
        healthy: false
    }]
}];

app.use(express.json());

//route handlers
// / route

// req and res -> request and response
app.get("/", function(req, res){
   const johnkidneys= users[0].kidneys;
   const numberofkidneys = johnkidneys.length;
   let numberofhealthykidneys = 0;
   for(let i=0;i<johnkidneys.length;i++){
    if(johnkidneys[i].healthy){
        numberofhealthykidneys = numberofhealthykidneys+1;
    }
   } 
   const numberofunhealthykidneys = numberofkidneys - numberofhealthykidneys;
   res.json({
    numberofkidneys,
    numberofhealthykidneys,
    numberofunhealthykidneys
   })
})

app.post("/", function(req, res){
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy: isHealthy
    })
    res.json({
        msg: "Done!"
    })
})

app.put("/", function(req, res){
    for(let i=0;i<users[0].kidneys.length;i++){
        users[0].kidneys[i].healthy=true;
    }
    res.json({});
})

//removing all the unhealthy kidneys
app.delete("/", function(req, res){
    //only if there is atleast one unhealthy kidney is there do this, else return 411
    if(Isthereatleastoneunhealthykidney()){
        const newkidneys=[];
        for(let i=0;i<users[0].kidneys.length;i++){
            if(users[i].kidneys[i].healthy){
                newkidneys.push({
                    healthy: true
                })
            }
        }
        users[0].kidneys = newkidneys;
        res.json({
            msg: "Done!"
        })
    }
    else{
        res.sendStatus(411);
    }
})


function Isthereatleastoneunhealthykidney(){
    let atleastoneunhealthykidney = false;
    for(let i=0;i<users[0].kidneys.length;i++){
        if(!users[i].kidneys[i].healthy){
            atleastoneunhealthykidney = true;
        }
    }
    return atleastoneunhealthykidney
}

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
