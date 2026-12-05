
# CampusConnect - Student Event Management System

Name: Sridhar Deeksha

Module Group: L1

## Project Title

CampusConnect - Student Event Management System

CampusConnect is a web application designed to help students find and register for campus events. It also allows event organizers to create, view, update and delete events.

## Key Features

1. Add Event - Create new campus events with details such as name, description, category, location, date and time.

2. View All Events - View all available campus events.

3. Search Events by Category - Search for events based on categories such as Sports, Technology and Arts.

4. View Event by ID - Retrieve the details of a specific campus event.

5. Update Event - Update existing event information.

6. Delete Event - Remove events from the system.

7. Register for Event - Register students for campus events.

### Additional Features

- Add Student - Add student details to the database.
- View Registrations - View event registrations together with student and event information using Mongoose populate.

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

## References

### 1. EGL301 Lab Materials

Nanyang Polytechnic - Web API Development

- Lab 3 - Express JS
- Lab 4 - MongoDB I
- Lab 5 - MongoDB II
- Lab 6 - REST API I
- Lab 7 - REST API II
- Lab 9 - Mongoose Populate

### 2. Online Documentation

Express JS:
https://expressjs.com/

Mongoose:
https://mongoosejs.com/docs/

Postman:
https://learning.postman.com/docs/

### 3. External APIs

Data.gov.sg - 2-Hour Weather Forecast:
https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast

Nager.Date - Public Holidays:
https://nagerholidays.com/api/v4/Holidays/SG/2027

### 4. External Node Modules

PDFKit:
https://www.npmjs.com/package/pdfkit

Validator:
https://www.npmjs.com/package/validator

### 5. API Documentation

CampusConnect API Documentation:
https://deeksha-sri-s-team.docs.buildwithfern.com

### 6. AI Declaration

ChatGPT (OpenAI) was used to assist with generating ideas for the application,Generating mock data required for the node module,Generating mock schema required for the node module.

