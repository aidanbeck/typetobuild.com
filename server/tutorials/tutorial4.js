//https://youtu.be/1BfCnjr_Vjg

//Normal Websockets, not socket.io

//client sends http request to server
//server sends 101 switching protocols response
//^handshake is complete
//TCP/IP connection left open, messages can pass between

//ws library, is that built in? It is not
const WebSocket = require('ws');
const server = new WebSocket.Server({port: '8080'});

//everthing is event based. first event is connection from client:
server.on('connection', socket => {

    socket.on('message', message => { //listen to messages

        socket.send(`Roger that! ${message}`); //what is ` and ${message}?


    });
});

//lets look at client side code
//this is not on an actual client, would need to be
const socket = new WebSocket('ws:localhost:8080');

//listen for messages
socket.onmessage = ({ data }) => {
    console.log("message from server ", data); //o shit can you do this instead of +'s??
};

document.querySelector('button').onclick = () => {
    socket.send("hello");
}

//this doesnt work. idk how to get the client stuff in the right place
//and also i don't need ws, i need socket.io

//starting socket.io in tutorial5.js