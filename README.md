# csc3700_Project_Milestone
## PART 1 INSTRUCTIONS
Our Project: Semester Project -- Aurora CS Course Scheduler

In your terminal make sure to be in the project1 directory also pointing to the src directory before running the first command in terminal 1:

example:

PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project1\src> npm install
Next Command in the same directory location:
PS C:\Users\(urName)\WebstormProjects\csc3700_Project_Milestone\Project1\src> npm run dev

In the second terminal(terminal2):

To start our JSON we will have to be in the Project1 directory location;

Run command:
npx json-server --watch db/db.json --port 3333
___________________________________________________________________________________________
PART 2 INSTRUCTIONS
Open a terminal(1) and navigate to the server directory:

cd server npm install npm run dev

The Express API runs at:

http://localhost:3000

Configure and Start the React Client
Open the root project directory and make sure the root .env file contains:

VITE_API_BASE_URL=http://localhost:3000

Then install dependencies and start the React application in a second terminal:

npm install npm run dev

The React application runs at:
http://localhost:5173

Keep both the Express server and React development server running while using the application.
___________________________________________________________________________________________

http://localhost:5173

Keep both the Express server and React development server running while using the application.
