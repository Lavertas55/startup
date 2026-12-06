import React from 'react';

import { ContactInfo } from "../components/contacts/contactInfo";
import { EditContactForm } from "../components/contacts/editContactForm";
import { useParams } from 'react-router-dom';
import { apiFetch } from '../utils/api-fetch';
import { useWebSocketSubscription } from '../utils/websocket-client';
import { MessageDialog } from '../components/shared/messageDialog';

async function fetchContact(contactId) {
    const response = await apiFetch(`/api/contact/${encodeURIComponent(contactId)}`);
    if (!response.ok) {
        const body = await response.json();
        throw new Error(body.msg || 'Failed to load contact.');
    }
    return response.json();
}

export function Contact() {
    const [formVisible, setFormVisible] = React.useState(false);
    const { contactId } = useParams();
    const [contact, setContact] = React.useState(null);
    const [error, setError] = React.useState(null);
    const activeRef = React.useRef(false);

    const refreshContact = React.useCallback(() => {
        fetchContact(contactId)
            .then((updatedContact) => {
                if (activeRef.current) setContact(updatedContact);
            })
            .catch((err) => {
                if (activeRef.current) setError(`⚠ Error: ${err.message}`);
            });
    }, [contactId]);

    const handleSocketError = React.useCallback(() => {
        if (activeRef.current) {
            setError('⚠ WebSocket connection failed. Live contact updates are unavailable.');
        }
    }, []);

    React.useEffect(() => {
        activeRef.current = true;
        refreshContact();
        return () => {
            activeRef.current = false;
        };
    }, [refreshContact]);

    useWebSocketSubscription('contact', contactId, refreshContact, handleSocketError);

    return (
        <main className="container-fluid bg-secondary text-center">
            <div>
                {!formVisible && contact && <ContactInfo contact={contact} onToggle={setFormVisible} />}

                {formVisible && contact && <EditContactForm contact={contact} onToggle={setFormVisible} onSaved={setContact} onError={setError} />}
                {!contact && <p className="alert alert-warning">Contact not found.</p>}
            </div>
            <MessageDialog message={error} onHide={() => setError(null)} />
        </main>
    );
}
