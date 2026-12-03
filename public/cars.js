// PART 4: MY GARAGE (cars from my Express API)

const garageName = document.getElementById('garage-name');
const carForm = document.getElementById('car-form');
const makeInput = document.getElementById('make-input');
const modelInput = document.getElementById('model-input');
const yearInput = document.getElementById('year-input');
const statusInput = document.getElementById('status-input');
const notesInput = document.getElementById('notes-input');
const carError = document.getElementById('car-error');
const addCarButton = document.getElementById('add-car-button');
const carFilter = document.getElementById('car-filter');
const refreshButton = document.getElementById('refresh-button');
const carCount = document.getElementById('car-count');
const carStatus = document.getElementById('car-status');
const carList = document.getElementById('car-list');

let cars = [];

// Show a message above the cars (same idea as Project 3)
function showMessage(text, type) {
    carStatus.textContent = text;
    carStatus.className = 'status ' + type;
}

// Put the garage name from the server in the heading
async function loadGarageName() {
    try {
        const info = await getGarageInfo();
        garageName.textContent = info.garageName;
    } catch (error) {
        // If this fails it's not a big deal, it just keeps saying "My Garage"
        console.log('Could not load the garage name');
    }
}

// Get the cars from my API
async function loadCars() {
    // Render's free plan puts the app to sleep, so the first load can be slow
    showMessage('Loading cars... (if the site was asleep this can take up to a minute)', 'loading');
    refreshButton.disabled = true;
    carList.innerHTML = '';

    try {
        cars = await getCars();
        showMessage('Cars loaded!', 'success');
    } catch (error) {
        cars = [];
        showMessage('Sorry, the cars could not be loaded. Check your internet and click Refresh.', 'error');
    }

    refreshButton.disabled = false;
    showCars();
}

// Make a card for each car
function showCars() {
    carList.innerHTML = '';

    // Only keep the cars that match the filter
    const carsToShow = cars.filter(function(car) {
        if (carFilter.value === 'all') {
            return true;
        }
        return car.status === carFilter.value;
    });

    // Count how many I owned and how many are next
    const ownedCars = cars.filter(function(car) {
        return car.status === 'Owned';
    });
    const targetCars = cars.filter(function(car) {
        return car.status === 'Next Target';
    });
    carCount.textContent = 'Owned: ' + ownedCars.length + '  |  Next targets: ' + targetCars.length;

    if (carsToShow.length === 0) {
        carList.innerHTML = '<p class="no-results">No cars to show.</p>';
        return;
    }

    carsToShow.forEach(function(car) {
        // I used createElement and textContent here instead of innerHTML,
        // because anyone on the live site can add a car, and textContent
        // makes sure the text they type shows up as plain text.
        const card = document.createElement('div');
        card.className = 'car-card';

        // Next targets get a different color
        if (car.status === 'Next Target') {
            card.classList.add('target');
        }

        const title = document.createElement('h3');
        // Only put the year in front if there is one
        if (car.year) {
            title.textContent = car.year + ' ' + car.make + ' ' + car.model;
        } else {
            title.textContent = car.make + ' ' + car.model;
        }

        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = car.status;

        const details = document.createElement('p');
        details.className = 'details hidden';
        if (car.notes) {
            details.textContent = car.notes;
        } else {
            details.textContent = 'No notes for this one yet.';
        }

        const detailsButton = document.createElement('button');
        detailsButton.className = 'small-button';
        detailsButton.textContent = 'See Notes';
        detailsButton.title = 'Show or hide the notes';

        // Show or hide the notes
        detailsButton.addEventListener('click', function() {
            details.classList.toggle('hidden');

            if (details.classList.contains('hidden')) {
                detailsButton.textContent = 'See Notes';
            } else {
                detailsButton.textContent = 'Hide Notes';
            }
        });

        card.appendChild(title);
        card.appendChild(badge);
        card.appendChild(details);
        card.appendChild(detailsButton);
        carList.appendChild(card);
    });
}

// Add a car when the form is submitted
carForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const newCar = {
        make: makeInput.value.trim(),
        model: modelInput.value.trim(),
        year: yearInput.value.trim(),
        status: statusInput.value,
        notes: notesInput.value.trim()
    };

    carError.textContent = '';

    // Check it here first so the user doesn't have to wait for the server
    if (newCar.make === '' || newCar.model === '') {
        carError.textContent = 'Please type the make and the model.';
        return;
    }

    showMessage('Adding your car...', 'loading');
    addCarButton.disabled = true;

    try {
        const savedCar = await addCar(newCar);
        cars.push(savedCar);
        showCars();
        showMessage(savedCar.make + ' ' + savedCar.model + ' was added to the garage!', 'success');
        carForm.reset();
    } catch (error) {
        showMessage('Sorry, the car could not be added. ' + error.message, 'error');
    }

    addCarButton.disabled = false;
});

// Show the cars again when the filter changes
carFilter.addEventListener('change', function() {
    showCars();
});

// Refresh button gets the cars from the API again
refreshButton.addEventListener('click', function() {
    loadCars();
});

// When the page opens, get the garage name and the cars
loadGarageName();
loadCars();
