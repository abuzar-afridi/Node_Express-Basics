const express = require("express");
const app = express(); // here express return an object


let port = 8080;

app.listen(port, () => { // used to specify port for request/response
    console.log(`The Doors Number ${port} is open.`);
})


//* /////////////////////////////////////
// use() ---> can accept any type of request(put, patch, get, delete, etc) of any route/path and respond to it.
// app.use((req, res) => {
// console.log(req); // print request
// res.send("Request has been printed");
// res.send({
//     name: "Abuzar",
//     friend: "Israr"
// })
//     res.send(`<h1>Fruits</h1><ul><li>Apple</li><li>Banana</li><li>Orange</li></ul>`);

// })
//* /////////////////////////////////////


//* /////////////////////////////////////
// // get() use to respond to the get request of the specified path
// app.get("/", (req, res) => {
//     res.send("You contacted the root path like www.google.com");
// });
// app.get("/abuzar", (req, res) => {
//     res.send("You contacted the abuzar path like www.google.com/abuzar");
// });
// app.get("/israr", (req, res) => {
//     res.send("You contacted the israr path like www.google.com/israr");
// });

// app.get("/abuzar/afridi", (req, res) => {
//     res.send("You contacted the israr path like www.google.com/abuzar/afridi");
// });


// // the "/*splat" path is used when an unknown is requested like "/abuzar" path which is didnot exist in our server
// app.get("/*splat", (req, res) => {
//     res.send("You contacted the unknown path");
//     res.status(404);
// });
//* /////////////////////////////////////

//* /////////////////////////////////////
// In "/profile/:username/:id", username and id are path parameters which is send through URL to the server
// app.get("/profile/:username/:id", (req, res) => {
//     console.log(req.params); // params is an object which contain all path parammeter
//     let { username } = req.params;
//     // res.send(`Welcome ${username}`);
//     res.send(`<h1>Welcome ${username}</h1>`);
// })
// app.get("/profile/:username/:id/password", (req, res) => {
//     let { username } = req.params;
//     res.send(`Welcome ${username}! Enter the password__________________`);
// })
//* /////////////////////////////////////


//* /////////////////////////////////////  
// In "www.google.com/search?q=marvel&s=studio" the things after ? are queries. q is the variable which store query
app.get("/search", (req, res) => {
    // console.log(req.query);
    let { q, id} = req.query;  
    if(q && id){
        res.send(`<h1>Here are your queries: name: ${q},  id: ${id}</h1>`);
    } else{
        res.send("<h1>You search nothing</h1>");
    }
});
