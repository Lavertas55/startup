const cookieParser = require('cookie-parser');
const express = require('express');

const { buildContainer } = require('./build');
const { errorHandler } = require('./utils');

function createServer(updates) {

    const app = express();
    
    // Build Handlers
    const { authHandlers, courseHandlers, studentHandlers, contactHandlers, reminderHandlers } = buildContainer(updates);

    // Register Middleware
    app.use(express.json());
    app.use(cookieParser());

    // Serve react page
    app.use(express.static('public'));

    var apiRouter = express.Router();
    app.use('/api', apiRouter);

    // Register API Endpoints
    apiRouter.post('/auth/register', authHandlers.registerHandler.bind(authHandlers));
    apiRouter.post('/auth/login', authHandlers.loginHandler.bind(authHandlers));
    apiRouter.delete('/auth/logout', authHandlers.logoutHandler);
    apiRouter.get('/auth/validate', authHandlers.verifyAuth, authHandlers.validateAuthHandler);

    // Register Class Endpoints
    apiRouter.get('/course/:id', authHandlers.verifyAuth, courseHandlers.getCourseHandler);
    apiRouter.get('/course', authHandlers.verifyAuth, courseHandlers.getCoursesHandler);
    apiRouter.post('/courses', authHandlers.verifyAuth, courseHandlers.addCourseHandler); // TODO: refactor to /course

    // Register Student Endpoints
    apiRouter.get('/student/:id', authHandlers.verifyAuth, studentHandlers.getStudentHandler);
    apiRouter.get('/student', authHandlers.verifyAuth, studentHandlers.getStudentsHandler);
    apiRouter.post('/student', authHandlers.verifyAuth, studentHandlers.addStudentHandler);

    // Register Contact Endpoints
    apiRouter.get('/contact/:id', authHandlers.verifyAuth, contactHandlers.getContactHandler);
    apiRouter.get('/contact', authHandlers.verifyAuth, contactHandlers.getContactsHandlers);
    apiRouter.post('/contact', authHandlers.verifyAuth, contactHandlers.addContactHandler);
    apiRouter.put('/contact/:id', authHandlers.verifyAuth, contactHandlers.updateContactHandler);

    // Register Reminder Endpoints
    apiRouter.get('/reminder/:id', authHandlers.verifyAuth, reminderHandlers.getReminderHandler);
    apiRouter.get('/reminder', authHandlers.verifyAuth, reminderHandlers.getRemindersHandler);
    apiRouter.post('/reminder', authHandlers.verifyAuth, reminderHandlers.addReminderHandler);
    apiRouter.delete('/reminder/:id', authHandlers.verifyAuth, reminderHandlers.deleteReminderHandler);

    // Register Error Handler
    app.use(errorHandler());

    return app;
}

module.exports = { createServer };
