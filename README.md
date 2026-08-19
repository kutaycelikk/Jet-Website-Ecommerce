# JetStream - Private Jet Rental Platform

JetStream is a full-stack web application built for private jet rentals. The goal of this project was to create a clean, responsive user interface connected to a reliable backend API.

- Key Features

* UI Design: Built with React and Material UI, featuring a custom dark and gold theme that adapts to different screen sizes.
* Data Standardization: Added a custom frontend function to convert different aviation speed metrics (like Mach) into a standard Knots format for consistency.
* Smooth Navigation: Overrode default browser scrollbars with custom CSS and added smooth scrolling for a better user experience.
* Database Initialization: Used Spring Boot's `data.sql` to automatically seed the PostgreSQL database with initial jet data when the app starts.
* API Communication: Used Axios to handle all data requests between the React frontend and the Spring Boot backend.

- Tech Stack

-- Frontend
* React.js
* Material UI (MUI)
* Axios
* Vite

-- Backend
* Java 17+
* Spring Boot
* Spring Data JPA
* Maven

-- Database
* PostgreSQL


## Installation & Setup

To run this project locally, you will need to start the backend and frontend separately.

### 1. Backend Setup
1. Make sure PostgreSQL is running on your machine.
2. Update the `application.properties` file in the `src/main/resources` folder with your database credentials.
3. Open the `backend` folder in IntelliJ IDEA (or your preferred IDE).
4. Run the `Application.java` file.

Note: The backend will start on `http://localhost:8080` and the database will be automatically populated with initial data.

### 2. Frontend Setup
Open a new terminal, navigate to the `frontend` directory, and run the following commands:

```bash
cd frontend
npm install
npm run dev
