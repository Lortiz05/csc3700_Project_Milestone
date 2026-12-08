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
