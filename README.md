# csc3700_Project_Milestone
## PART 1 INSTRUCTIONS
Our Project: Semester Project -- Aurora CS Course Scheduler

### In your terminal make sure to be in the project1 directory also pointing to the src directory before running the first command in terminal 1:

example:

PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project1\src> npm install
### Next Command in the same directory location:
PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project1\src> npm run dev

### In the second terminal(terminal 2):

To start our JSON we will have to be in the Project1 directory location;

### Run command:
npx json-server --watch db/db.json --port 3333
___________________________________________________________________________________________
## PART 2 INSTRUCTIONS
### Open a terminal(1) and navigate to the server directory:
Once you are in PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project1\src> do the following commands:
cd server
npm install 
npm run dev
### The Express API runs at:

http://localhost:3002

### Configure and Start the React Client; open a second terminal(2) and navigate to the React CLient directory:
Once you are in PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project2Node> do the following commands:
npm install 
npm run dev

### Make sure the root .env file contains:

VITE_API_BASE_URL=http://localhost:3002

### The React application runs at:

http://localhost:5173

Keep both the Express server and React development server running while using the application.
___________________________________________________________________________________________
## PART 3 INSTRUCTIONS
Brief explanation of our two SQL files in Project2Node:

schema.sql: Creates the database tables, columns, relationships, and constraints.

seed.sql: Inserts initial records into those tables.

You generally run schema.sql first and seed.sql second but for our case, the tables, columns, relationships, and constraints have already been created.
### Open a terminal(1) and navigate to the React Client server directory:
Once you are in PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project1\src> do the following commands:
cd server
npm install 
npm run dev

Should be running on:
http://localhost:5173

### Configure and Start the Node/Express Server; open a second terminal(2) and navigate to the Node Server directory:
Once you are in PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project2Node> do the following commands:
npm install 
npm run dev

Should be running on:
http://localhost:3002

### Open a third terminal(3) and navigate to the Auth Server directory:
Once you are in PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project3Auth> do the following commands:
npm install 
npm run dev

Should be running on:
http://localhost:3001

Keep all three Node/Express, React Client, and Authentication development servers running while using the application.
____________________________________________________________________________________________
## FINAL DEPLOYMENT INSTRUCTIONS
Upon using PM2:
React:http://146.190.214.111:4112
Node:http://146.190.214.111:4012/api/courses
Auth:http://146.90.214.111:4212

**After Notes:**

Morgan was applied to Project2Node for debugging/testing if needed..

Small Problem we had was running into 404 error message when reloading the react "/login" page so we had to make the modification to pm2 slightly.

What was happening:

Let's say a new user starts on the login page and their computer automatically refreshes the page that is not signed-in and currently on "/login"; the first request is successful but once the page reloads/refreshes it will run into a "404" Not Found case.

*Why was it happening?*

**Answer:** 

Our React application has routes such as:

URL	React component

"/home" page

"/login",	Login page

"/about",	About page

"/courses/2150",	Course details

When you navigate from the home page to '/login', React Router handles the navigation inside the browser.

However, when you refresh '/login', the browser makes a new request directly to the server:
"GET /login"

Your static server originally tried to find a physical file called 'login' inside the dist directory.
It couldn't find one, so it returned:
"404 Not Found"

**The Fix:**

Originally, our PM2 process used:

npx serve dist -p 4112

from the word document "Lesson 11: Deploying to a Linux Server" provided by our professor.

We needed to change it to:

npx serve -s dist -p 4112

The important addition is '-s'.

It enables single-page application fallback. When the server receives a request for a route that doesn't correspond to a static file, it serves index.html instead.

React Router then reads the URL and displays the correct component.

Making the 404 Not Found page disappear. 

The End.
（￣︶￣）↗　
