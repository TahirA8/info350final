// PART 1: PROFILE FORM

// Get the form and the output elements from the HTML
const myForm = document.getElementById('user-form');
const nameInput = document.getElementById('name-input');
const emailInput = document.getElementById('email-input');
const colorInput = document.getElementById('color-input');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const formMessage = document.getElementById('form-message');

const cardName = document.getElementById('card-name');
const cardEmail = document.getElementById('card-email');
const cardColor = document.getElementById('card-color');
const profileBox = document.getElementById('profile-box');

// This function uses a CLOSURE.
// The profile variable is inside the function, so it is not global.
// Only getProfile and saveProfile can use it.
function createProfile() {
    let profile = {
        name: 'Tahir Ali',
        email: 'alit2@vcu.edu',
        color: '#007bff'
    };

    function getProfile() {
        return profile;
    }

    function saveProfile(newName, newEmail, newColor) {
        profile.name = newName;
        profile.email = newEmail;
        profile.color = newColor;
    }

    return {
        getProfile: getProfile,
        saveProfile: saveProfile
    };
}

const myProfile = createProfile();

// Check if the email looks like an email
function isValidEmail(email) {
    return email.includes('@') && email.includes('.');
}

// Put the saved profile on the profile card
function showProfile() {
    const profile = myProfile.getProfile();

    cardName.textContent = profile.name;
    cardEmail.textContent = profile.email;
    cardColor.textContent = profile.color;

    // Change the background color
    profileBox.style.backgroundColor = profile.color;
}

// Listen for when the user clicks the submit button
myForm.addEventListener('submit', function(event) {
    // Stop the page from refreshing
    event.preventDefault();

    // Get the values typed into the inputs
    const enteredName = nameInput.value.trim();
    const enteredEmail = emailInput.value.trim();
    const chosenColor = colorInput.value;

    // Clear the old messages
    nameError.textContent = '';
    emailError.textContent = '';
    formMessage.textContent = '';

    let formIsValid = true;

    // Check the name
    if (enteredName === '') {
        nameError.textContent = 'Please enter your name.';
        formIsValid = false;
    }

    // Check the email
    if (enteredEmail === '') {
        emailError.textContent = 'Please enter your email.';
        formIsValid = false;
    } else if (isValidEmail(enteredEmail) === false) {
        emailError.textContent = 'Please enter a valid email, like name@example.com.';
        formIsValid = false;
    }

    // Stop here if something is wrong
    if (formIsValid === false) {
        return;
    }

    // Save the new info and update the profile card
    myProfile.saveProfile(enteredName, enteredEmail, chosenColor);
    showProfile();
    formMessage.textContent = 'Your card was updated!';
});


// PART 2: TO-DO LIST

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskError = document.getElementById('task-error');
const filterSelect = document.getElementById('filter-select');
const sortButton = document.getElementById('sort-button');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');

// The tasks are stored in an array of objects
let tasks = [
    { id: 1, text: 'Deploy Project 4 to Render', done: false },
    { id: 2, text: 'Look at C5 Z06 listings', done: false },
    { id: 3, text: 'Sign up for a motorcycle safety course', done: false },
    { id: 4, text: 'Finish Project 3', done: true }
];

// Turn the tasks array into JSON text and save it
function saveTasks() {
    const jsonText = JSON.stringify(tasks);
    localStorage.setItem('dashboardTasks', jsonText);
}

// Get the JSON text back and turn it into an array again
function loadTasks() {
    const jsonText = localStorage.getItem('dashboardTasks');

    if (jsonText !== null) {
        tasks = JSON.parse(jsonText);
    }
}

// Show the tasks on the page
function showTasks() {
    // Remove the old list first
    taskList.innerHTML = '';

    // filter() makes a new array with only the tasks we want to show
    const tasksToShow = tasks.filter(function(task) {
        if (filterSelect.value === 'active') {
            return task.done === false;
        }
        if (filterSelect.value === 'done') {
            return task.done === true;
        }
        return true;
    });

    // Make one list item for each task
    tasksToShow.forEach(function(task) {
        const listItem = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.done;
        checkbox.id = 'task-' + task.id;

        const taskText = document.createElement('label');
        taskText.textContent = task.text;
        taskText.htmlFor = 'task-' + task.id;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-button';
        deleteButton.title = 'Remove this task';

        // Cross out the task if it is done
        if (task.done === true) {
            listItem.className = 'done';
        }

        // When the checkbox is clicked, mark the task done or not done
        checkbox.addEventListener('change', function() {
            task.done = checkbox.checked;
            saveTasks();
            showTasks();
        });

        // When Delete is clicked, keep every task except this one
        deleteButton.addEventListener('click', function() {
            tasks = tasks.filter(function(otherTask) {
                return otherTask.id !== task.id;
            });
            saveTasks();
            showTasks();
        });

        listItem.appendChild(checkbox);
        listItem.appendChild(taskText);
        listItem.appendChild(deleteButton);
        taskList.appendChild(listItem);
    });

    // Show a message if there is nothing in the list
    if (tasksToShow.length === 0) {
        taskList.innerHTML = '<li>No tasks to show.</li>';
    }

    // Count the tasks that are not done yet
    const tasksLeft = tasks.filter(function(task) {
        return task.done === false;
    });
    taskCount.textContent = 'Tasks left to do: ' + tasksLeft.length;
}

// Add a new task when the form is submitted
taskForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const enteredTask = taskInput.value.trim();

    // Check that the user typed something
    if (enteredTask === '') {
        taskError.textContent = 'Please type a task first.';
        return;
    }

    taskError.textContent = '';

    // Make a new task object and add it to the array
    const newTask = {
        id: Date.now(),
        text: enteredTask,
        done: false
    };
    tasks.push(newTask);

    taskInput.value = '';
    saveTasks();
    showTasks();
});

// Show the list again when the filter is changed
filterSelect.addEventListener('change', function() {
    showTasks();
});

// sort() puts the tasks in alphabetical order
sortButton.addEventListener('click', function() {
    tasks.sort(function(a, b) {
        return a.text.localeCompare(b.text);
    });
    saveTasks();
    showTasks();
});

// When the page opens, load the saved tasks and show them
loadTasks();
showTasks();