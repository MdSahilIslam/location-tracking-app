require('dotenv').config()
const express = require('express');
const http = require('http');
const socketio = require("socket.io");
const  ejs = require('ejs');
const path = require("path");


const app = express();
const PORT = process.env.PORT

app.set('view engine',"ejs");
app.set("views",path.resolve("views"));
app.use(express.static(path.resolve("./public")))

const server = http.createServer(app);

const io = new socketio.Server(server);

io.on("connection",(socket) => {
    socket.on("send-location",(location) => {
        const {latitude,longitude} = location;

        io.emit("curr-location",{id : socket.id, latitude,longitude})

    });

    socket.on("disconnect", () => {
        io.emit("user-disconneted",socket.id)
    })
    

})
app.get("/",(req,res) => {
    return res.render("index")
});

server.listen(PORT,() => {
    console.log(`----app is running on port ${PORT}----`)
})