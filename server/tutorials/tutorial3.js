
const express = require('express');
const { readFile, readFileSync } = require("fs").promises; 

const app = express();

let visits = 0;

app.get("/", async (request, response) => { //what is async?

    //const html = await readFile("webpage.html", "utf8");
    visits += 1;
    const html = "<h1>" + visits + "</h1>"
    response.send( html ); //what is await?

});

app.listen(process.env.PORT || 3000, console.log("http://localhost:3000"));

//so how do we deploy it to the cloud so people can actually use it?
//google app engine

//need google cloud platform account
//need google cloud command line tools installed

//create app.yaml
//runtime: nodejs12 //is it still version 12?

//appengine will look in package.json for a start script
//in scripts, add a "start": "node ."
//or a "start": "node xyzmainfile.js"
//quotion marks are meant to be there
