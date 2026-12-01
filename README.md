# FitTrack - Fitness Management System

## Project Overview

FitTrack is a web-based fitness management system developed using Python, Flask, and MySQL. It helps users manage workouts, track nutrition, monitor body measurements, and visualize fitness progress through an interactive dashboard.

## Developer

Sandeep Kumar Chavan

## Features

- Interactive fitness dashboard
- Workout management
- Exercise library
- Food and nutrition tracking
- Automatic calorie and macronutrient calculations
- Body weight and measurement tracking
- Fitness progress visualization
- Create, Read, Update, and Delete (CRUD) operations
- MySQL relational database integration

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- Flask
- REST APIs

### Database
- MySQL
- MySQL Connector for Python

### Development Tools
- Visual Studio Code
- MySQL Command Line
- Git
- GitHub

## System Architecture

Frontend (HTML, CSS, JavaScript)
        |
        v
Backend (Python Flask REST APIs)
        |
        v
MySQL Relational Database

## Database Design

Database Name: fittrack_db

The database consists of seven relational tables:

| Table | Purpose |
|---|---|
| users | Stores user profile information |
| exercises | Stores exercise information |
| workouts | Stores workout sessions |
| workout_details | Stores individual workout exercises |
| foods | Stores nutritional information |
| food_logs | Stores daily food consumption |
| body_progress | Stores body measurements and progress |

Primary keys, foreign keys, and constraints are used to maintain data integrity and relationships between tables.

## Project Structure

```text
FitTrack/
├── app.py
├── db.py
├── database.sql
├── requirements.txt
├── .gitignore
├── .env
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
└── templates/
    └── index.html
```

The .env file is created locally and is excluded from GitHub to protect database credentials.

## Installation and Setup

### Prerequisites

- Python 3
- MySQL Server
- Git
- Visual Studio Code (optional)

### Step 1: Clone the Repository

```bash
git clone https://github.com/SANDEEP-0309/FitTrack.git
cd FitTrack
```

Access permission is required while the repository is private.

### Step 2: Create a Virtual Environment

```bash
python3 -m venv venv
```

Activate on macOS or Linux:

```bash
source venv/bin/activate
```

Activate on Windows:

```bash
venv\Scripts\activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Import the MySQL Database

Ensure MySQL Server is running.

```bash
mysql -u root -p < database.sql
```

Enter your MySQL password when prompted.

The SQL file creates the fittrack_db database,
its tables, relationships, and demonstration records.

Warning: Importing this file can replace existing
FitTrack tables. Back up existing data first.

### Step 5: Configure Environment Variables

Create a .env file in the project root directory.

Example configuration:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=fittrack_db
```

Ensure the variable names match those used in db.py.

### Step 6: Run the Application

```bash
python app.py
```

Open the application in your browser:

http://127.0.0.1:5001

If a different port is displayed in the terminal,
use that address instead.

## Application Modules

### Dashboard
Displays an overview of fitness activities and statistics.

### Workouts
Allows users to manage workout sessions and exercise records.

### Nutrition
Tracks food consumption, calories, protein,
carbohydrates, and fats.

### Body Progress
Records weight, body fat percentage, chest,
waist, and arm measurements.

### Exercises
Displays exercises categorized by muscle group,
equipment, and exercise type.

## CRUD Operations

- CREATE: Add new fitness records.
- READ: Retrieve and display stored records.
- UPDATE: Modify existing records.
- DELETE: Remove selected records.

The Flask backend communicates with the MySQL
database to perform these operations.

## Security

Database credentials are stored in environment
variables and excluded from version control.

The database includes a demonstration user.
Authentication is not intended for production use.

## Future Enhancements

- User authentication and registration
- Personalized fitness recommendations
- Goal-setting and achievement tracking
- Mobile application integration
- AI-based workout and nutrition recommendations

## Conclusion

FitTrack demonstrates the practical implementation
of a relational database-driven web application
by integrating frontend development, backend APIs,
database management, CRUD operations, and data
visualization.

## Repository

https://github.com/SANDEEP-0309/FitTrack
