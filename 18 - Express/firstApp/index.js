const express = require('express');
const app = express();
const port = 3000;

//console.dir(app);

// Logs every request, then passes control to the matching route
// app.use((req, res, next) => {
//     console.log("WE GET A NEW REQUEST");
//     //console.dir(req);
//     // console.dir(req);
//     //res.send("HELLO, WE GOT YOUR REQUEST! THIS IS A RESPONSE");
//     //res.send("<h1>HELLO, WE GOT YOUR REQUEST! THIS IS A RESPONSE</h1>");
//     next();
// });

// ROUTING 

// /cats => "meow"

// /dogs => "woof"

// /''/ => Welcome

app.get('/', (req, res) => {
    res.send("<h1>WELCOME MY HOMEPAGE</h1>")
});


app.get('/r/:subreddit', (req, res) => { //path parameters
    // console.log(req.params)
    const {subreddit} = req.params;
    //res.send('THIS IS A SUBREDDIT');
    res.send(`BROWSING THE ${subreddit}`);
})

app.get('/r/:subreddit/:postid', (req, res) => { //path params
    // console.log(req.params)
    const {subreddit, postid} = req.params;
    //res.send('THIS IS A SUBREDDIT');
    res.send(`BROWSING THE ${subreddit} IN POST ${postid}`);
})

// QUERY STRINGS

app.get('/cats', (req, res) => {
    console.log("CAT REQUEST!");
    res.send("<h1>MEOW</h1>");
});

app.post('/cats', (req, res) => {
    console.log("CAT REQUEST!");
    res.send("<h1>POST REQUEST /cats</h1>");
});

app.get('/dogs', (req, res) => {
    console.log("DOG REQUEST!");
    res.send("<h1>Woof woof</h1>")
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

app.get('/search', (req, res) => {
    console.log(req.query);
    res.send('QUERY STRING');
});

app.get('/{*path}', (req, res, next) => {
    res.send('it does not exist.');
    next();
})

