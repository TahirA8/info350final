# Project 4 – My Dashboard with an Express Back-End (deployed on Render)

**Tahir Ali** – Final Project (Modules 6 & 7)

**Live site:** https://YOUR-APP-NAME.onrender.com ← *(replace with my Render link)*

---

## About this project

This is the same dashboard I've been building all semester. Project 1 was the profile card, Project 2 added the to-do list, and Project 3 got data from a fake API (jsonplaceholder). For this project I replaced the fake API with **my own Express.js server**, then put the whole thing online with Render.

For the data I picked something I actually care about: **cars**. I'm really into JDM cars. I've owned a Nissan 350Z, a 370Z, a Mazda Miata, an Acura RSX, an Acura TSX, and on the European side a 2011 BMW 328i and an older E46 3 Series. My next goal is to try American muscle, probably a **C5 Corvette Z06**, and to get a **motorcycle** and learn how to ride. So the new section of the dashboard is **"My Garage"**. It shows the cars I've owned and my next targets, and you can add more cars to it.

## Features

**Back-end (server.js)**
- `GET /api/items` sends all the cars as JSON
- `POST /api/items` adds a new car and sends it back as JSON (status 201)
- It checks the data in the POST. If the make or model is missing, it sends a `400` with a JSON error message
- `GET /api/info` sends the garage name, which comes from an environment variable
- Unknown `/api/...` routes get a `404` with a JSON error instead of an HTML page
- `express.json()` middleware so the server can read the JSON in POST requests
- My own logging middleware that prints the time, the method and the URL of every request
- `express.static` serves the front-end files from the `public` folder, so the front-end and the back-end run on the same link

**Front-end**
- The garage loads the cars from my API automatically when the page opens
- A form to add a car (make, model, year, Owned / Next Target, notes) that sends a POST
- Filter to show All / Owned / Next Target cars
- A counter for how many cars I've owned and how many targets I have
- "See Notes" button on each card to show or hide the notes
- The profile card and to-do list from Projects 1 and 2 still work

**UX / error handling**
- Loading message while it waits for the API. It also says the first load can be slow, because Render's free plan puts the app to sleep
- The buttons turn gray and can't be clicked while it's waiting, so you can't add the same car twice
- Friendly error messages (red box) if the cars can't load or a car can't be added
- Form checking on the front-end and again on the server
- Responsive: on a phone screen everything stacks into one column
- Cards move up a little with a shadow when you hover on them, and "Next Target" cars have an orange stripe instead of blue

## Files

```
final_project_ali/
├── server.js          ← my Express server (the API)
├── package.json       ← says the app needs express and how to start it
├── .gitignore         ← keeps node_modules out of GitHub
├── README.md
└── public/            ← the front-end (Express sends these files)
    ├── index.html
    ├── style.css
    ├── app.js         ← profile card + to-do list (projects 1 and 2)
    ├── api.js         ← the fetch calls to my API
    └── cars.js        ← the garage section (project 4)
```

## How to run it on my computer

1. Install Node.js (version 18 or newer)
2. Open the project folder in the terminal and run:
   ```
   npm install
   npm start
   ```
3. Go to http://localhost:3000

To try the environment variable on my laptop:
```
GARAGE_NAME="Tahir's JDM Garage" npm start
```
(On Windows PowerShell it is `$env:GARAGE_NAME="Tahir's JDM Garage"; npm start`)

## Environment variables

| Variable | What it does | Where it is set |
|---|---|---|
| `GARAGE_NAME` | The title of the garage section on the page | I set it myself in Render → Environment |
| `PORT` | The port the server runs on | Render sets this one automatically. On my laptop it uses 3000 |

In `server.js` I read them like this:
```js
const PORT = process.env.PORT || 3000;
const GARAGE_NAME = process.env.GARAGE_NAME || 'My Garage';
```
The `||` part is the backup value in case the variable isn't set.

## How I deployed it on Render

1. Put the project on GitHub (without node_modules, that's what `.gitignore` is for)
2. Logged into https://render.com and clicked **New + → Web Service**
3. Connected my GitHub and picked this repo
4. Settings I used:
   - **Language:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Clicked **Deploy** and watched the logs until it said `Server is running on port ...`
6. Opened the `.onrender.com` link to check it

### Setting the environment variable
1. In my service on Render I went to the **Environment** tab
2. Added a variable: Key `GARAGE_NAME`, Value `Tahir's JDM Garage`
3. Saved it and picked **Save, rebuild, and deploy**
4. When it finished, I refreshed the site and the heading said **"Tahir's JDM Garage"** instead of "My Garage", so the variable is working
5. The logs also print `Garage name is: Tahir's JDM Garage` when the server starts

## Special notes
- The cars are saved in an array in `server.js`, not in a database. So any cars added on the live site go away when Render restarts or the app goes to sleep, and the list goes back to my original cars. A real database would be the next step.
- On the free plan the app sleeps after about 15 minutes with no visitors, so the first load after that can take around a minute. That's why I put that note in the loading message.
- I left the year empty for most of my old cars. The card just doesn't show a year if there isn't one.

## Screenshots

**Live app in the browser**
![Live app](screenshots/live-app.png)

**Deploying on Render**
![Render deploy logs](screenshots/render-deploy.png)

**Environment variable in Render**
![Render environment tab](screenshots/render-env.png)

## What I learned / what was hard
- The biggest change from Project 3 is that I made the API myself this time instead of just using someone else's. Seeing my own requests show up in the terminal from the logging middleware was cool.
- At first my POST kept getting `undefined` for everything in `req.body`. That was because I forgot `app.use(express.json())`.
- When I forgot `next()` in my logging middleware, the page just loaded forever.
- I used `/api/items` in my fetch calls instead of `http://localhost:3000/api/items`, so I don't have to change the code when it goes on Render.
- In Project 3 I built the cards with `innerHTML`. This time I used `createElement` and `textContent`, because anyone on the live site can add a car, and this way whatever they type shows up as plain text.
- Environment variables made more sense once I saw it work: I changed the value on Render and the site changed without me touching the code.
