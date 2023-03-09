
const express = require('express');
const { readFile, readFileSync } = require("fs"); 

const app = express();
//when a user navigates to a url in the browser, it's a get request
//they are requesting data, not trying to change anything

app.get("/", (request, response) => {
    readFile("webpage.html", "utf8", (err, html) => {

        if (err) {
            response.status(500).send("sorry, out of order");
        }

        response.send(html);

    });
});
//first argument is url the user will navigate to
// Request: user's incoming data
// Response: your outgoing data


app.listen(process.env.PORT || 3000, console.log("http://localhost:3000"));

//note: callbacks can be difficult to work with
//callback hell: callbacks nested in callbacks etc etc

//a solution: use promises instead of callbacks
//done in tutorial3.js