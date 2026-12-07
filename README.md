# [StudentAware](https://startup.evrw.click/)

This application serves as a central repository to record efforts to contact and support students in a class. This allows greater collaboration and planning from Instructors and TAs in reaching out to struggling students and offering support.

### Elevator pitch

Many times students struggle for one reason or another, and it can be difficult for instructors and TAs to coordinate their efforts and also track what they have already done to help students. StudentAware provides a simple web interface for instructors and TAs to record information about students and efforts made to support them. This information can be shared with other Instructors and TAs to better coordinate efforts.

### Design

Here is a few design concepts for the main page, student overview, and student profile pages.

![Design image](StudentAware.svg)

### Key features

- Secure login over HTTPS
- Ability to create courses and students
- Record contact attempts/success
- Courses, students, contact attempts are stored with persistence
- Set reminders to contact specific students with Discord message reminders

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - Six HTML pages for the site's structure.
    - Login
    - Courses Overview
    - Course Creation
    - Students Overview
    - Student Creation
    - Student Profile
- **CSS** - Application styling that looks good on various screen sizes, using good spacing, and colors.
- **React** - Provides interactive elements (login, course creation, record interaction, etc.). Also handles routing and components.
- **Service** - Backend Service with endpoints for:
    - Login
    - Registration
    - Creating courses/students
    - Viewing courses and students
    - Viewing course and student info
    - Reminders to contact students using Discord's API
- **DB/Login** - Stores logins, courses, students, and contact attemps in database. Cannot view or update courses/students without authenticating.
- **WebSocket** - When a user submits a contact attempt, new course, or new student it is broadcast to all users.

## 🚀 Specification Deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
    - Created my GitHub Repo based off of provided template
- [x] Proper use of Markdown
    - Use of lists, headers, and checklists
- [x] A concise and compelling elevator pitch
    - Wrote a short elevator pitch to start my README
- [x] Description of key features
    - Laid out my key features in an unordered list
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
    - Laid out personal backend services and use of Discord's API
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.
    - Used Figma to create three sketches of my application

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server** - I completed this part and chose to use an elastic ip address.
- [x] **Leased domain name** - I leased my domain name
- [x] **Server accessible** from my domain: [https://evrw.click](https://evrw.click)

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - Created 8 pages to view and edit course and student information.
- [x] **Proper HTML element usage** - Each page has a header, footer, and main element with additional elements where needed.
- [x] **Links** - Pages link to simulate web app usage.
- [x] **Text** - Text added to display course, student, and site info.
- [x] **3rd party API placeholder** - Reminder table and form on `static/example-student.html` will use Discord API to send message reminders.
- [x] **Images** - Profile picture added for students.
- [x] **Login placeholder** - Login place holder present on `index.html`.
- [x] **DB data placeholder** - Courses, students, and contact attempt tables have placeholder data.
- [x] **WebSocket placeholder** - Websocket will be used to update table data without need to refresh the page.

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Visually appealing colors and layout. No overflowing elements.** - Used centralized style sheets to achieve consistent look and feel.
- [x] **Use of a CSS framework** - I used bootstrap.
- [x] **All visual elements styled using CSS** - There is no raw html.
- [x] **Responsive to window resizing using flexbox and/or grid display** - Buttons and table layout resize with window.
- [x] **Use of an imported font** - Imported font from google.
- [x] **Use of different types of selectors including element, class, ID, and pseudo selectors** - I used tags, classes, and some ids.

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Bundled using Vite** - I installed and setup vite.
- [x] **Components** - I broke each page into a couple of components.
- [x] **Router** - Every page uses routing.

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **All functionality implemented or mocked out** - Mocked out websockets and forms/auth.
- [x] **Hooks** - I made use of useState and useEffect hooks to make certain components interactive.

## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Node.js/Express HTTP service** - I implemented an express backend to handle api requests.
- [x] **Static middleware for frontend** - I have an error handler middleware and also use the json, cookieParser, and router middlewares.
- [x] **Calls to third party endpoints** - I use the discord webhook api to send reminder messages.
- [x] **Backend service endpoints** - I added multiple endpoints to request and modify data.
- [x] **Frontend calls service endpoints** - The frontend calls the service endpoints to update and fetch data.
- [x] **Supports registration, login, logout, and restricted endpoint** - The service supports logout, registration, login and has restricted endpoints.
- [x] **Uses BCrypt to hash passwords** - Passwords are stored as a hash using BCrypt.

## 🚀 DB deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Stores data in MongoDB** - Student, course, contact, and reminder data is stored in db.
- [x] **Stores credentials in MongoDB** - Credentials and user info is stored in db.

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Backend listens for WebSocket connection** - Backend waits for WebSocket connection request from client.
- [x] **Frontend makes WebSocket connection** - Frontend requests WebSocket connection from server.
- [x] **Data sent over WebSocket connection** - Subscription requests are made for resources by id and server transmits update notifications.
- [x] **WebSocket data displayed** - WebSocket data is used to trigger a requery of the api displaying new info on page.
- [x] **Application is fully functional** - App is fully functional.
