import { apiFetch } from '../../utils/api-fetch';
import React from 'react';

import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import { useWebSocketSubscription } from '../../utils/websocket-client';

export function CourseTable({ onToggle, refreshKey }) {
    const [courses, setCourses] = React.useState([]);
    const [webSocketRefreshKey, setWebSocketRefreshKey] = React.useState(0);

    const handleCourseUpdate = React.useCallback(() => {
        setWebSocketRefreshKey((key) => key + 1);
    }, []);

    useWebSocketSubscription('course', '*', handleCourseUpdate);

    React.useEffect(() => {
        apiFetch('/api/course')
            .then((response) => response.json())
            .then(({ courses }) => {
                setCourses(courses);
            });
    }, [refreshKey, webSocketRefreshKey]);

    const courseRows = [];
    if (courses.length) {
        for (const course of courses) {
            courseRows.push(
                <tr key={course.id}>
                    <th scope="row">{course.id}</th>
                    <td><Link className="text-reset" to={`/course/${course.id}`}>{course.name}</Link></td>
                    <td>{course.students.length}</td>
                </tr>
            );
        }
    } else {
        courseRows.push(
            <tr key='0'>
                <td className='text-center' colSpan='3'>No courses registered</td>
            </tr>
        );
    }

    return (
        <div className="card rounded-3 mb-3" id="courses-table">
            <div className="card-header">
                <div className="table-title-container">
                    <div className="table-title mb-2">
                        <h1>Courses</h1>
                    </div>
                    
                    <Button
                        variant="primary"
                        type="button"
                        id="add-course-btn"
                        onClick={() => onToggle(true)}
                    >
                        Add Course
                    </Button>
                </div>
            </div>

            <div className="card-body">
                <table className="table table-bordered md-0 mb-0 table-responsive table-light table-striped table-hover">
                    <thead>
                        <tr>
                            <th scope="col">Code</th>
                            <th scope="col">Name</th>
                            <th scope="col"># Students</th>
                        </tr>
                    </thead>

                    <tbody className="table-group-divider">
                        {courseRows}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
