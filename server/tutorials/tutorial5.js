//https://youtu.be/1BfCnjr_Vjg?t=234

const express = require('express');
const { readFile, readFileSync } = require("fs").promises; 
const app = express();
const http = require('http').createServer(app);
app.get("/", async (request, response) => {

    const html = await readFile("tutorial5_app.html", "utf8");
    response.send( html ); 

});


const io = require('socket.io')(http, { //import socket.io, takes the http server as an arg
    cors: { origin: "*"} //security risk? what does this do?
});

//listen to connection of a client
io.on('connection', (socket) => { //gets access to socket obj

    console.log(socket.id + ' connected');

    //on that socket, we can listen to any even we want. for example, 'message'
    socket.on('message', (message) => {
        console.log(message);
        io.emit('message', `${socket.id.substr(0,2)} said ${message}`); //emit data to everyone. How do you emit to just the client you're recieving from? what is socket.id? what are the back ticks and the $'s and {}'s?
    });

})

http.listen(8080, () => console.log('listening on http://localhost:8080'));
//^ what's the structure of this? how do I make it https?