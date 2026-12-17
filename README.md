\# CivicTrack – Smart Public Infrastructure Issue Reporting and Resolution Tracking System



\## About the Project



CivicTrack is a MERN stack web application designed to help citizens report public infrastructure problems and track their resolution.



It provides a centralized platform to report issues such as road damage, streetlight failures, water leakage, garbage accumulation, and drainage problems.



The system allows users to submit reports, view reported issues, search and filter complaints, update issue statuses, and delete reports.

## Live Demo

The CivicTrack application is deployed and publicly accessible.

**Live Website:** https://civictrack-live.vercel.app/

**Frontend:** Vercel

**Backend:** Render

**Database:** MongoDB Atlas



\## Features



\- Report public infrastructure issues.

\- Store reports in MongoDB.

\- View all submitted issues.

\- Search issues by title, description, and location.

\- Filter issues by category and status.

\- Update issue status.

\- Delete reported issues.

\- Dashboard statistics.

\- Responsive user interface.

\- REST API integration.



\## Technologies Used



\### Frontend

\- React.js

\- Vite

\- JavaScript

\- HTML

\- CSS



\### Backend

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose



\### Development Tools

\- Visual Studio Code

\- Git and GitHub

\- Postman



\## Project Structure



```text

CivicTrack/

├── client/

│   └── src/

│       ├── components/

│       ├── App.jsx

│       ├── App.css

│       └── index.css

│

├── server/

│   ├── src/

│   │   ├── config/

│   │   ├── controllers/

│   │   ├── middleware/

│   │   ├── models/

│   │   ├── routes/

│   │   └── server.js

│   └── test/

│

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/anusripalanivel78-prog/CivicTrack.git

cd CivicTrack

```



\### 2. Install frontend dependencies



```bash

cd client

npm install

```



\### 3. Install backend dependencies



Open another terminal:



```bash

cd server

npm install

```



\### 4. Configure environment variables



Create a `.env` file inside the server folder and configure your MongoDB connection string and required environment variables.



Never upload actual database credentials to GitHub.



\### 5. Start the backend



```bash

cd server

npm start

```



\### 6. Start the frontend



Open another terminal:



```bash

cd client

npm run dev

```



Open the local Vite URL displayed in the terminal.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/health | Check server and database health |

| GET | /api/issues | Retrieve all issues |

| POST | /api/issues | Create an issue |

| GET | /api/issues/:id | Retrieve an issue |

| PATCH | /api/issues/:id | Update an issue |

| DELETE | /api/issues/:id | Delete an issue |

| GET | /api/issues/stats | Retrieve issue statistics |



\## Database



MongoDB Atlas is used to store reported infrastructure issues.



Each issue contains information such as title, description, category, location, and status.



\## Testing



Backend API tests are included in the server/test directory.



The frontend production build was successfully verified using:



```bash

npm run build

```



\## Future Enhancements



\- User authentication and authorization.

\- Image uploads for issue evidence.

\- Admin dashboard.

\- GPS-based issue location.

\- Notifications for status updates.

\- Role-based access for citizens and administrators.



\## Developer

## Application Screenshots

### 1. Home Page
![CivicTrack Home Page](screenshots/homepage.png)

### 2. Report Issue
![CivicTrack Report Issue](screenshots/report-issue.png)

### 3. Explore Issues
![CivicTrack Explore Issues](screenshots/explore-issues.png)

## Code0-Assisted Development Activities

Code0 was used as an AI-assisted development tool during the development of CivicTrack. The following activities were completed with Code0 assistance and independently verified.

### Activity 1: Backend Architecture and Database Setup

**Code0 Assistance:**
Code0 was used to establish the backend structure using Node.js, Express.js, MongoDB, and Mongoose. It helped create the database configuration, Issue model, server setup, health-check endpoint, and error-handling middleware.

**Files Involved:**
- `server/src/config/db.js`
- `server/src/models/Issue.js`
- `server/src/middleware/errorMiddleware.js`
- `server/src/server.js`

**Independent Verification:**
- Installed backend dependencies.
- Ran the backend validation/check command successfully.
- Started the backend server locally.
- Verified the health endpoint and confirmed that MongoDB was connected.

### Activity 2: Issue Management API Development

**Code0 Assistance:**
Code0 helped implement REST API functionality for creating, retrieving, updating, and deleting infrastructure issue reports. It also assisted with issue status management and dashboard statistics.

**Files Involved:**
- `server/src/controllers/issueController.js`
- `server/src/routes/issueRoutes.js`
- `server/src/routes/dashboardRoutes.js`

**Independent Verification:**
- Tested issue creation and retrieval.
- Verified that submitted issues were stored in MongoDB.
- Checked issue updates and deletion functionality.
- Confirmed that the frontend could retrieve and display submitted issues.

### Activity 3: Backend API Testing and Error Handling

**Code0 Assistance:**
Code0 assisted in preparing backend API tests and implementing error-handling functionality to improve API reliability.

**Files Involved:**
- `server/src/middleware/errorMiddleware.js`
- `server/test/`

**Independent Verification:**
- Executed the backend API test suite.
- Verified that all 5 focused API tests passed with 0 failures.
- Checked the health endpoint in the browser.
- Verified the deployed application by submitting an issue and confirming that it appeared in the Explore Issues section.

**Conclusion:**

Code0 assisted with backend development and testing. The generated implementation was independently reviewed, executed, and verified during local development and live deployment.



\*\*Anusri P.\*\*



GitHub: https://github.com/anusripalanivel78-prog

