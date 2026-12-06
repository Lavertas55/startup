function createContactHandlers(contactService, updates) {
    return {
        async getContactHandler(req, res) {
            const contact = await contactService.getContact(req.params.id);
            if (!contact) res.status(404).send({ msg: 'Contact not found' });

            res.send(JSON.stringify(contact));
        },

        async getContactsHandlers(req, res) {
            const studentId = req.query.student;

            const contacts = await contactService.getContactsByStudent(studentId);

            res.send({ contacts });
        },

        async addContactHandler(req, res) {
            const { student, course } = req.body;
            await contactService.addContact(
                student,
                course,
                req.body.timestamp,
                req.body.instructor,
                req.body.method,
                req.body.success
            );

            updates.publish('student', student);
            updates.publish('course', course);
            res.status(204).end();
        },

        async updateContactHandler(req, res) {
            const { timestamp, instructor, method, success, notes } = req.body;
            const contact = await contactService.getContact(req.params.id);
            await contactService.updateContact(req.params.id, { timestamp, instructor, method, success, notes });

            updates.publish('contact', req.params.id);
            if (contact?.student) updates.publish('student', contact.student);
            if (contact?.course) updates.publish('course', contact.course);
            res.status(204).end();
        }
    };
}

module.exports = { createContactHandlers };
