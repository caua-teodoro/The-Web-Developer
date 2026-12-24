const express = require('express');
const app = express();
const path = require('path');
const redditData = require('./data.json');
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));

app.get('/', (req, res) => {
    //res.send('WELCOME. How are you doing?');
    res.render('home.ejs');
});

app.get('/cats', (req, res) => {
    const cats = ['Blue', 'Rocket', 'Monty', 'Stephanie', 'Winston'];
    res.render('cats', { cats: cats });
});

app.get('/r/:subreddit', (req, res) => {
    const { subreddit } = req.params;
    const data = redditData[subreddit];
    if (data) {
        //console.log(data);
        res.render('subreddit', { ...data });
    } else {
        res.render('notfound', { subreddit });
    }

});

app.get('/random', (req, res) => {
    const num = Math.floor(Math.random() * 100) + 1;
    res.render('random', { rand: num, title: 'Random Number Generator' });
});

app.listen(port, () => {
    console.log(`LISTENING ON PORT ${port}`);
});
