Student Management System (CRUD)

This project is a simple Student Management System built using HTML, CSS, and JavaScript. It allows users to manage student records by performing all CRUD operations:

Create – Add a new student

Read – Display the list of students

Update – Edit student information

Delete – Remove a student from the table

Features

✔ Add student using Full Name, Email, and Score (0–100) ✔ Form validation (empty fields & score limit) ✔ Auto-increment student ID ✔ Update and delete any student ✔ Data stored in a simple JavaScript array ✔ Clean and simple UI

Technologies Used

HTML – Structure of the page

CSS – Styling and layout

JavaScript – CRUD logic

Project Files index.html style.css script.js

How It Works Create

When clicking the Add button:

Inputs are read from the form

Validation checks if fields are empty

Score must be between 0 and 100

Student is added to the database array

Table reloads using the Read() function

Read

The function loops through the database array and displays each student in a table.

Update

When clicking update, the form fills with old data

The button text changes from Add to Update

After editing, the data is saved and table updates

Delete

The student is removed using:

database.splice(index, 1);

And the table refreshes.

User Interface

The UI contains:

A form for adding/updating students

A responsive table that displays:

Student ID

Full Name

Email

Score

Update button

Delete button

Run the Project

You don’t need any installation.

Download the project

Open index.html in any browser

The CRUD app works immediately

Author

Developed by: Fadoua Bach Simple, clean project created to practice JavaScript CRUD functionality.