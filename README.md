
# CampusConnect - Student Event Management System

Name: Sridhar Deeksha

Module Group: L1
## Project Title
CampusConnect - Student Event Management System

CampusConnect is a web application that allows students to browse and register for campus events. Event organizers can also create, manage and update events.

## Key Features
1. Add a new campus event.
2. View all campus events.
3. Search events by category.
4. View event details by ID.
## Project Title

CampusConnect - Student Event Management System

CampusConnect is a web application designed to help students find and register for campus events. It also allows event organizers to create, view, update and delete events.

## Key Features

1. Add Event - Organizers can create new campus events with details such as name, description, category, location, date and time.

2. View All Events - Students can view all available campus events.

3. Search Events by Category - Students can search for events based on categories such as Sports, Technology and Arts.

4. View Event by ID - Users can retrieve the details of a specific event.

5. Update Event - Organizers can update existing event information.

6. Delete Event - Organizers can remove events from the system.

7. Register for Event - Students can register for campus events.

### Additional Features

- Add Student - Add student details to the database.
- View Registrations - View event registrations together with student and event information.



## External APIs

### 1. Data.gov.sg - 2-Hour Weather Forecast API

API Link:
https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast

This API provides weather forecasts for different areas in Singapore.

CampusConnect will use this API to help students check the weather before attending outdoor campus events, such as sports activities.

HTTP Method: GET

### 2. Nager.Date - Public Holidays API

API Link:
https://nagerholidays.com/api/v4/Holidays/SG/2027

This API provides a list of public holidays in Singapore.

CampusConnect will use this API to help organizers check public holidays when planning campus events.

HTTP Method: GET



## External Node Modules

### 1. PDFKit

Module Link:
https://www.npmjs.com/package/pdfkit

PDFKit is a Node.js module used to generate PDF documents.

CampusConnect will use PDFKit to generate an event registration confirmation in PDF format. The PDF will contain the student's name, event name, date and location.

### 2. Validator

Module Link:
https://www.npmjs.com/package/validator

Validator is a Node.js module used to check whether user input is valid.

CampusConnect will use Validator to check student email addresses before saving student details to the database.
