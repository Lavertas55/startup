import React from 'react';
import { useParams } from 'react-router-dom';
import { StudentReminders } from "../components/students/studentReminders";
import { StudentContacts } from "../components/students/studentContacts";
import { useWebSocketSubscription } from '../utils/websocket-client';

export function Student() {
    const { studentId } = useParams();
    const [refreshKey, setRefreshKey] = React.useState(0);
    const handleStudentUpdate = React.useCallback(() => {
        setRefreshKey((key) => key + 1);
    }, []);

    useWebSocketSubscription('student', studentId, handleStudentUpdate);

    return (
        <main className="container-fluid bg-secondary text-center">
            <div>
                <StudentContacts refreshKey={refreshKey} />

                <StudentReminders refreshKey={refreshKey} />
            </div>
        </main>
    );
}
