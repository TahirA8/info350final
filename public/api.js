// This file talks to my Express API
// In Project 3 these went to jsonplaceholder, now they go to my own server.
// I didn't put the full website address in the URLs, just /api/...
// That way it works on my laptop and on Render without changing anything.

// Get the garage name (it comes from the environment variable on the server)
async function getGarageInfo() {
    const response = await fetch('/api/info');

    if (response.ok === false) {
        throw new Error('Could not get the garage info');
    }

    const data = await response.json();
    return data;
}

// Get all the cars
async function getCars() {
    const response = await fetch('/api/items');

    if (response.ok === false) {
        throw new Error('Could not get the cars');
    }

    const data = await response.json();
    return data;
}

// Send a new car to the API with POST
async function addCar(car) {
    const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(car)
    });

    const data = await response.json();

    // If the server said no, it sends back { error: '...' }, so I show that message
    if (response.ok === false) {
        throw new Error(data.error);
    }

    return data;
}
