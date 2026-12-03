// PROJECT 4: MY EXPRESS SERVER
// In Project 3 I used a fake API (jsonplaceholder).
// Now I made my own API with Express, and it also sends my front-end files.

const express = require('express');
const app = express();

// Render picks the port for the app and puts it in process.env.PORT
// On my laptop there is no PORT, so it uses 3000
const PORT = process.env.PORT || 3000;

// I set this one myself in the Render dashboard (Environment tab)
// If it is not set, it just says "My Garage"
const GARAGE_NAME = process.env.GARAGE_NAME || 'My Garage';


// MIDDLEWARE

// This lets the server read JSON that the front-end sends in a POST
app.use(express.json());

// My logging middleware, it prints every request in the terminal
// (on Render you can see these in the Logs tab)
app.use(function(req, res, next) {
    const time = new Date().toLocaleTimeString();
    console.log(time + ' - ' + req.method + ' ' + req.url);
    next(); // without next() the request gets stuck here, learned that the hard way
});

// Sends everything in the public folder (index.html, css, js)
app.use(express.static(__dirname + '/public'));


// MY CARS DATA
// The cars I have owned and the ones I want next.
// It is just an array, so new cars go away when the server restarts.

let cars = [
    { id: 1, make: 'Nissan', model: '350Z', year: '2008', status: 'Owned', notes: 'My first Z.' },
    { id: 2, make: 'Nissan', model: '370Z', year: '2010', status: 'Owned', notes: 'Went from one Z to the next one.' },
    { id: 3, make: 'Mazda', model: 'Miata', year: '1992', status: 'Owned', notes: 'Small, light and so fun on back roads.' },
    { id: 4, make: 'Acura', model: 'RSX', year: '2003', status: 'Owned', notes: 'The good old K24' },
    { id: 5, make: 'Acura', model: 'TSX', year: '2005', status: 'Owned', notes: 'The comfy daily driver.' },
    { id: 6, make: 'BMW', model: '328i', year: 2011, status: 'Owned', notes: 'My second BMW.' },
    { id: 7, make: 'BMW', model: '3 Series (E46)', year: '2004', status: 'Owned', notes: 'My first German car. The older 3 Series.' },
    { id: 8, make: 'Chevrolet', model: 'Corvette C5 Z06', year: '', status: 'Next Target', notes: 'Time to try some American muscle..' },
    { id: 9, make: 'Motorcycle', model: '(still deciding)', year: '', status: 'Next Target', notes: 'Want to get a bike soon and start learning how to ride.' }
];

// The id for the next car that gets added
let nextId = 10;


// ROUTES

// Sends the garage name so the front-end can show it
// This is how I can check that my environment variable works on Render
app.get('/api/info', function(req, res) {
    res.json({ garageName: GARAGE_NAME });
});

// GET all the cars
app.get('/api/items', function(req, res) {
    res.json(cars);
});

// POST a new car
app.post('/api/items', function(req, res) {
    const make = req.body.make;
    const model = req.body.model;
    const year = req.body.year;
    const status = req.body.status;
    const notes = req.body.notes;

    // Check the data before saving it
    // 400 means the request had something wrong in it
    if (!make || !model) {
        return res.status(400).json({ error: 'Make and model are required.' });
    }

    if (status !== 'Owned' && status !== 'Next Target') {
        return res.status(400).json({ error: 'Status has to be Owned or Next Target.' });
    }

    if (year && isNaN(year)) {
        return res.status(400).json({ error: 'Year has to be a number.' });
    }

    const newCar = {
        id: nextId,
        make: make,
        model: model,
        year: year || '',
        status: status,
        notes: notes || ''
    };

    nextId = nextId + 1;
    cars.push(newCar);

    // 201 means something new was created
    res.status(201).json(newCar);
});

// If someone goes to an /api route that does not exist, send a JSON error
app.use('/api', function(req, res) {
    res.status(404).json({ error: 'That API route does not exist.' });
});


// START THE SERVER
app.listen(PORT, function() {
    console.log('Server is running on port ' + PORT);
    console.log('Garage name is: ' + GARAGE_NAME);
});
