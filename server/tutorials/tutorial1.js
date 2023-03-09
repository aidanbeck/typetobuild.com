

//global.luckyNum = "23";
//can be used anywhere

//process.platform
//I don't fully understand, it's always the current process

//node.js is an Async event-driven js runtime
//event loop, stuff moved to other threads

//events and call backs
//listen to events

//before a node process finishes, it EMITS an event "exit"
//we can listen to the event using on, and register a callback function as the second argument
process.on('exit', function() {


});

//you can also create your own (what?) from scratch
const { EventEmitter } = require("events"); //what are {} for? what is require? what is "events"?
const eventEmitter = new EventEmitter(); //what exactly does creating this new object do? what's the capitalization difference?

eventEmitter.on("lunch", () => { //what is () = >? a function equivelant?
    console.log("yum");
});

eventEmitter.emit("lunch");
eventEmitter.emit("lunch");

//Notes:
//.on("thing", function) is a listener and executer
//.emit("thing") emits something to be listened to

//Node file systen: FS
//using db.txt

//import 2 functions from "the file system module":
const { readFile, readFileSync } = require("fs"); //are readfile and readfilesync built in somewhere? what is require? is "fs" built in?
//sync = blocking, means that it will have to finish all it's work before other code can run
const txt = readFileSync("./db.txt", "utf8");
//reading file can take a while, especially if large
console.log(txt);
console.log("do this asap");

//make it non-blocking by making it a callback
readFile("./db.txt", "utf8", (err,txt) => { //what is err, txt? what is the difference between readFile and readFileSync? oh wait readFileSync has Sync which means blocking
    console.log(txt);
});

//promises are also async and non-blocking.
//they tend to create cleaner code when compared to callbacks
//const { readFile } = require("fs").promises; //are fs and promises built in? where are they from
async function hello() { //what is async? built in of func name?
    const file = await readFile("./db.txt", "utf8"); //what is await?
}
//^why does this not work? doesnt do anything, readfile is also already taken

//SEVEN: Modules & NPM
//a module is a javascript file that exports it's code
//node has a bunch of built-in modules, like fs and events
//there is a list of others. Can I scrap a lot of them?

//traditional way to import a module in node is using the require() function

//node just added support for ES modules, and import/export (wtf is that)
//most old code still uses require

//okay we're creating our own module now, gonna make my-module.js
const myModule = require("./my-module");
console.log(myModule); //when file is empty it just outputs: {}, meaning empty object

console.log(myModule.science);

//eventually you will want to use someone else's code module
//you can do that using Node Package Manager, or NPM
//    hmmmmm, idk if i wanna do this. it adds a buncha files
// type: npm init -y
//^y uses default options, will let you install things
//this will add package.json
// type: npm install express
//express is a very popular lightweight web app framework
//this will add package-lock.json
//it will also add node_modules folder. Is this for your modules too or only npm modules? is websocket a module?
//you should probably never modify code in node_modules folder

const express = require('express');
//now we building full-stack web app
//server lives on url. when use makes request, server will respond with html

//lets create an express app, which creates different urls and endPoints that a user can navigate to in a browser (??)

const app = express();
//when a user navigates to a url in the browser, it's a get request
//they are requesting data, not trying to change anything
app.get("/", (request, response) => {

});
//first argument is url the user will navigate to
//express gives us two parameters: Request & Response
// Request: user's incoming data
// Response: your outgoing data

//12:58 https://youtu.be/ENrzD9HAZK4

//yes socket.io is a package, I will likely need express and socket.io at least.
//I should utilize packages to cut development time