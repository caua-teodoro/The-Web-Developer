const express = require('express');
const app = express();
const path = require('path');
const port = 3000;
const UUID = require('uuid');
const methodOverride = require('method-override');

// app.use runs for every single request that comes in, regardless of the HTTP verb (GET, POST, etc.) or the path. It is used to set up middleware functions that can modify the request and response objects, or perform other tasks before passing control to the next middleware function or route handler.
// 2. 
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
app.use(express.json()); // Middleware to parse JSON bodies
app.use(methodOverride('_method'));
app.set('views', path.join(__dirname, 'views')); // Set the directory where the view templates are located
app.set('view engine', 'ejs');

let comments = [
    {
        id: UUID.v4(),
        username: 'Todd',
        comment: 'lol that is so funny!'
    },
    {
        id: UUID.v4(),
        username: 'Skyler',
        comment: 'I like to go birdwatching with my dog'
    },
    {
        id: UUID.v4(),
        username: 'Sk8erBoi',
        comment: 'Plz delete your account, Todd'
    },
    {
        id: UUID.v4(),
        username: 'onlysayswoof',
        comment: 'woof woof woof'
    }
]

app.get('/comments', (req, res) => { // GET display all comments
    res.render('comments/index', { comments });
});

app.get('/comments/new', (req, res) => { // GET display form to create a new comment
    res.render('comments/new');
});

app.post('/comments', (req, res) => { // POST creates a new comment on server
    const { comment, username } = req.body;
    const id = UUID.v4();
    comments.push({ comment, username, id });
    res.redirect('/comments');
    //console.log(req.body);
    //res.send("IT WORKED");
});

app.get('/comments/:id', (req, res) => { // GET Details for one specific comment
    const { id } = req.params;
    const comment = comments.find(c => c.id === id);
    res.render('comments/show', { comment });
});


app.get('/comments/:id/edit', (req, res) => { 
    const { id } = req.params;
    const comment = comments.find((c) => (c.id === id));
    res.render('comments/edit', {comment});
});

app.patch('/comments/:id', (req, res) => { // PATCH
    const { id } = req.params;
    const newCommentText = req.body.comment;
    const foundComment = comments.find((c) => (c.id === id));

    if (!foundComment) {
        return res.status(404).send('Comentário não encontrado');
    }
    foundComment.comment = newCommentText;
    res.redirect('/comments');
});

app.delete('/comments/:id', (req, res) => {
    const { id } = req.params;

    // const foundComment = comments.find((c) => (c.id === id));

    // if (!foundComment) {
    //     return res.status(404).send('Comentário não encontrado');
    // }

    comments = comments.filter((comment) => (comment.id !== id));

    res.redirect('/comments');

});


// app.get('/', (req, res) => {
//     //res.render('index.ejs');
// });

// app.get('/tacos', (req, res) => {
//     res.send('GET /tacos response');
// });

// app.post('/tacos', (req, res) => {
//     // 1. console.log(req.body); undefined because we haven't set up body parsing middleware yet
//     // 2. console.log(req.body); now it will log the parsed body
//     console.log(req.body);
//     const { tacos, quantity } = req.body;
//     res.send(`POST /tacos response: ${quantity} ${tacos}`);

//     //res.send('POST /tacos response');
// });



// REST ROUTES
// /resources - index route (GET) - show all resources
// /resources - create route (POST) - create a new resource
// /resources/:id - show route (GET) - show one specific resource
// /resources/:id - update route (PUT/PATCH) - update a specific resource
// /resources/:id - delete route (DELETE) - delete a specific resource


app.listen(port, () => {
    console.log(`LISTENING ON PORT ${port}`);
});