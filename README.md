\# CivicTrack – Smart Public Infrastructure Issue Reporting and Resolution Tracking System



\## About the Project



CivicTrack is a MERN stack web application designed to help citizens report public infrastructure problems and track their resolution.



It provides a centralized platform to report issues such as road damage, streetlight failures, water leakage, garbage accumulation, and drainage problems.



The system allows users to submit reports, view reported issues, search and filter complaints, update issue statuses, and delete reports.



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



\*\*Anusri P.\*\*



GitHub: https://github.com/anusripalanivel78-prog

