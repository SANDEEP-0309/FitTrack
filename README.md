
# FitTrack - Fitness Management System

## Project Overview

FitTrack is a web-based fitness and nutrition management system developed using Python, Flask, and MySQL.

The application helps users manage workout sessions, track daily food consumption, calculate nutritional intake, monitor body measurements, and visualize fitness progress through an interactive dashboard.

FitTrack demonstrates the practical implementation of a relational database-driven application by integrating frontend development, backend REST APIs, database management, and CRUD operations.

## Developer

**Sandeep Kumar Chavan**

## Project Objectives

- Design and implement a relational database system.
- Develop a functional and user-friendly web application.
- Connect the frontend and database through backend APIs.
- Implement Create, Read, Update, and Delete operations.
- Maintain data integrity using primary and foreign keys.
- Provide fitness and nutrition tracking functionality.
- Visualize fitness statistics and body progress.

## Key Features

- Interactive fitness dashboard
- Workout management
- Exercise library
- Daily food and nutrition tracking
- Automatic calorie calculations
- Protein, carbohydrate, and fat calculations
- Body weight and measurement tracking
- Fitness progress visualization
- CRUD operations
- MySQL relational database integration

## Technologies Used

| Category | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, Flask |
| API | REST APIs |
| Database | MySQL |
| Database Connector | MySQL Connector for Python |
| Development Environment | Visual Studio Code |
| Database Management | MySQL Command Line |
| Database Modeling | dbdiagram.io |
| Version Control | Git |
| Repository Hosting | GitHub |

## System Architecture

FitTrack follows a three-tier application architecture.

```text
+--------------------------------------+
|          Presentation Layer          |
|       HTML, CSS, JavaScript          |
+--------------------------------------+
                   |
                   | HTTP Requests / Responses
                   |
+--------------------------------------+
|          Application Layer           |
|        Python Flask REST APIs        |
|           Business Logic             |
+--------------------------------------+
                   |
                   | SQL Queries
                   |
+--------------------------------------+
|              Data Layer              |
|        MySQL Relational Database     |
+--------------------------------------+
```

### Presentation Layer

Provides the user interface for accessing the dashboard,
managing workouts, tracking nutrition, and monitoring
body progress.

### Application Layer

Processes user requests, implements application logic,
handles CRUD operations, and communicates with the
MySQL database.

### Data Layer

Stores and manages user profiles, exercises, workouts,
food information, nutrition logs, and body measurements.

## Database Design

**Database Name:** `fittrack_db`

The FitTrack relational database consists of:

- 7 relational tables
- 56 columns
- 7 primary keys
- 6 foreign key relationships

### Database Tables

| Table | Primary Key | Purpose |
|---|---|---|
| users | user_id | Stores user profiles and fitness goals |
| exercises | exercise_id | Stores exercise information |
| workouts | workout_id | Stores workout sessions |
| workout_details | detail_id | Stores individual workout exercises |
| foods | food_id | Stores food and nutritional information |
| food_logs | log_id | Stores daily food consumption |
| body_progress | progress_id | Stores body measurements and progress |

## Entity Relationship Diagram (ERD)

The following ER diagram represents the relational
database structure of FitTrack, including its tables,
attributes, primary keys, and foreign key relationships.

![FitTrack Database ER Diagram](docs/FitTrack_ER_Diagram.png)

The ER diagram was created using dbdiagram.io based
on the implemented MySQL database schema.

### Database Relationships

| Parent Table | Child Table | Foreign Key | Relationship |
|---|---|---|---|
| users | food_logs | user_id | One-to-Many |
| users | workouts | user_id | One-to-Many |
| users | body_progress | user_id | One-to-Many |
| foods | food_logs | food_id | One-to-Many |
| workouts | workout_details | workout_id | One-to-Many |
| exercises | workout_details | exercise_id | One-to-Many |

### Relationship Explanation

- One user can have multiple food log records.
- One user can have multiple workout sessions.
- One user can have multiple body progress records.
- One food item can appear in multiple food logs.
- One workout can contain multiple exercise entries.
- One exercise can appear in multiple workout details.

Primary keys uniquely identify records, while foreign
keys establish relationships between tables and
maintain referential integrity.

The email column in the users table also uses a
unique constraint to prevent duplicate email addresses.

## Application Modules

### 1. Dashboard

Provides an overview of fitness activities and
statistics through an interactive interface.

### 2. Workout Management

Allows users to manage workout sessions and
individual exercise records.

Workout information includes:

- Workout name
- Workout date
- Duration
- Calories burned
- Exercise details
- Sets and repetitions
- Weight lifted
- Notes

### 3. Exercise Library

Stores and displays exercise information based on:

- Exercise name
- Muscle group
- Exercise type
- Equipment
- Description

### 4. Nutrition Management

Allows users to track daily food consumption and
nutritional intake.

Nutrition information includes:

- Food name
- Serving size
- Quantity consumed
- Calories
- Protein
- Carbohydrates
- Fats
- Meal type

Supported meal categories include breakfast,
lunch, dinner, and snacks.

### 5. Body Progress Tracking

Allows users to record and monitor body measurements.

Supported measurements include:

- Body weight
- Body fat percentage
- Chest measurement
- Waist measurement
- Arm measurement
- Record date
- Notes

## CRUD Operations

FitTrack uses CRUD operations to manage application data.

| Operation | Description | SQL Command |
|---|---|---|
| CREATE | Add new fitness records | INSERT |
| READ | Retrieve and display records | SELECT |
| UPDATE | Modify existing records | UPDATE |
| DELETE | Remove selected records | DELETE |

The Flask backend processes application requests
and communicates with MySQL to perform the
corresponding database operations.

## Backend API Integration

The Flask backend provides REST API functionality
for communication between the frontend and the
relational database.

The application uses HTTP requests to perform
data retrieval and modification operations.

The backend implementation is available in `app.py`,
while database connection logic is maintained in `db.py`.

## Project Structure

```text
FitTrack/
|
|-- app.py
|-- db.py
|-- database.sql
|-- requirements.txt
|-- README.md
|-- .gitignore
|
|-- docs/
|   |-- FitTrack_ER_Diagram.png
|
|-- static/
|   |-- css/
|   |   |-- style.css
|   |
|   |-- js/
|       |-- script.js
|
|-- templates/
|   |-- index.html
|
|-- .env        (Created locally)
|-- venv/       (Created locally)
```

### File Description

| File | Description |
|---|---|
| app.py | Flask application and backend API logic |
| db.py | MySQL database connection |
| database.sql | Database schema and demonstration records |
| requirements.txt | Required Python dependencies |
| README.md | Project documentation |
| .gitignore | Files excluded from Git version control |
| .env | Local database configuration |
| index.html | Application frontend |
| style.css | User interface styling |
| script.js | Frontend JavaScript functionality |
| docs/ | Database design documentation |

The `.env` file and virtual environment are created
locally and are excluded from the GitHub repository.

## Installation and Setup

### Prerequisites

Before installing FitTrack, ensure the following
software is available:

- Python 3
- MySQL Server
- Git
- Visual Studio Code (optional)
- A modern web browser

MySQL Workbench is not required. The database can
be configured using the MySQL command line.

### Step 1: Clone the Repository

```bash
git clone https://github.com/SANDEEP-0309/FitTrack.git
cd FitTrack
```

Access permission is required while the repository
is private.

### Step 2: Create a Virtual Environment

```bash
python3 -m venv venv
```

Activate the virtual environment on macOS or Linux:

```bash
source venv/bin/activate
```

Activate on Windows Command Prompt:

```bash
venv\Scripts\activate
```

### Step 3: Install Python Dependencies

```bash
pip install -r requirements.txt
```

This installs the Python packages required to
run the application.

### Step 4: Configure the MySQL Database

Ensure MySQL Server is running.

Import the database using the following command:

```bash
mysql -u root -p < database.sql
```

Enter your MySQL password when prompted.

The SQL file creates the `fittrack_db` database,
relational tables, foreign key relationships,
and demonstration records.

**Warning:** Importing the SQL file may replace
existing FitTrack tables. Back up existing data
before importing.

### Step 5: Verify the Database

Log in to MySQL:

```bash
mysql -u root -p
```

Select the FitTrack database:

```sql
USE fittrack_db;
```

Display the database tables:

```sql
SHOW TABLES;
```

Expected tables:

```text
body_progress
exercises
food_logs
foods
users
workout_details
workouts
```

Exit MySQL:

```sql
exit;
```

### Step 6: Configure Environment Variables

Create a file named `.env` in the project root
directory.

Example configuration:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=fittrack_db
```

Replace `your_mysql_password` with your actual
MySQL password.

Ensure the environment variable names match
those used in `db.py`.

Never upload the `.env` file to GitHub.

### Step 7: Run the Application

Start the Flask application:

```bash
python app.py
```

Open the following address in your web browser:

http://127.0.0.1:5001

If the terminal displays a different port,
use the displayed address instead.

### Step 8: Stop the Application

To stop the Flask development server, press:

```text
Ctrl + C
```

To deactivate the virtual environment:

```bash
deactivate
```

## Application Screenshots

Application screenshots will be added to the
documentation after the final interface review.

The screenshots will demonstrate:

- Fitness dashboard
- Workout management
- Exercise library
- Nutrition tracking
- Body progress tracking

## Application Testing

The application is tested by performing fitness
management operations through the user interface
and verifying the corresponding database records.

Testing activities include:

- Database connectivity verification
- Frontend and backend communication
- Adding and retrieving fitness records
- Updating and deleting records
- Nutrition calculation verification
- Primary key verification
- Foreign key relationship verification

The MySQL command line is used to inspect
database tables and verify stored information.

## Security and Data Integrity

FitTrack implements the following database and
configuration safeguards:

- Primary keys for unique record identification
- Foreign keys for referential integrity
- Unique email constraint
- Required field constraints
- Environment variables for database credentials
- Git exclusions for sensitive configuration files

The application includes a demonstration user
for academic testing purposes.

Authentication and authorization are not intended
for production use.

FitTrack should be considered an educational
application rather than a production-ready
fitness platform.

## Troubleshooting

### Database Connection Error

- Verify that MySQL Server is running.
- Check the database username and password.
- Verify the `.env` configuration.
- Confirm that `fittrack_db` exists.

### Missing Python Packages

Run:

```bash
pip install -r requirements.txt
```

### Application Not Opening

- Confirm that the Flask server is running.
- Check the terminal for errors.
- Open the correct localhost address and port.

### Missing Database Tables

Verify that `database.sql` was imported
successfully.

Back up existing data before re-importing
the database schema.

## Future Enhancements

- Secure user authentication and registration
- Personalized fitness recommendations
- Advanced fitness analytics
- Goal-setting and achievement tracking
- Barcode-based food tracking
- Mobile application integration
- Wearable fitness device integration
- AI-based workout recommendations
- AI-based nutrition recommendations
- Cloud database deployment

## Learning Outcomes

This project demonstrates practical knowledge of:

- Relational database design
- Entity relationship modeling
- Primary and foreign keys
- Database constraints
- SQL queries
- Python programming
- Flask application development
- REST API integration
- Frontend web development
- CRUD operations
- Git and GitHub version control
- Software documentation

## Conclusion

FitTrack demonstrates the successful integration
of frontend development, backend APIs, and a
relational database management system.

The project provides a functional platform for
managing workouts, tracking nutrition, and
monitoring fitness progress while demonstrating
fundamental database management and software
development concepts.

## GitHub Repository

https://github.com/SANDEEP-0309/FitTrack

## Project Status

Academic database management and software
development project.

---

**Developed by Sandeep Kumar Chavan**

**FitTrack - Track Your Fitness. Build Your Progress.**
