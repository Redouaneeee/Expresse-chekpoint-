const express = require('express');
const path = require('path');
const workingHours = require('./middleware/workingHours');

const app = express();


app.set('view engine', 'pug');
app.set('views', './views');


app.use(express.static(path.join(__dirname, 'public')));


app.use(workingHours);


app.get('/', (req, res) => {
    res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us' });
});


app.listen(4000, () => {
    console.log(`Server running at http://localhost:4000`);
});