function createStudentHandlers(studentService, courseService, updates) {
    return {
        async addStudentHandler(req, res) {
            const classes = Array.isArray(req.body.classes)
                ? req.body.classes
                : (req.body.classes ? [req.body.classes] : []);
            const student = await studentService.addStudent(
                req.body.id,
                req.body.name,
                classes
            );

            if (classes.length !== 0) {
                for (const course of classes) {
                    await courseService.registerStudent(course, student.id);
                }
            }

            updates.publish('student', student.id);
            for (const course of classes) {
                updates.publish('course', course);
            }
            res.status(204).end();
        },

        async getStudentHandler(req, res) {
            const student = await studentService.getStudent('id', req.params.id);

            res.send({
                id: student.id,
                name: student.name,
                courses: student.courses
            });
        },

        async getStudentsHandler(req, res) {
            const { course } = req.query;

            let students;
            if (course) {
                students = await studentService.getStudentsByCourse(course);
            } else {
                students = await studentService.getAllStudents();
            }

            res.send({ students: students });
        }
    };
}

module.exports = { createStudentHandlers };
