function createReminderHandlers(reminderService, updates) {
    return {
        async getReminderHandler(req, res) {
            const reminder = await reminderService.getReminder(req.params.id);

            res.send(JSON.stringify(reminder));
        },

        async getRemindersHandler(req, res) {
            const reminders = await reminderService.getRemindersByStudent(req.query.student);

            res.send({ reminders });
        },

        async addReminderHandler(req, res) {
            await reminderService.addReminder(
                req.body.studentId,
                req.body.timestamp,
                req.body.courseId
            );

            updates.publish('student', req.body.studentId);
            res.status(204).end();
        },

        async deleteReminderHandler(req, res) {
            const reminder = await reminderService.getReminder(req.params.id);
            await reminderService.removeReminder(req.params.id);

            if (reminder?.student) updates.publish('student', reminder.student);
            res.status(204).end();
        }
    };
}

module.exports = { createReminderHandlers };
