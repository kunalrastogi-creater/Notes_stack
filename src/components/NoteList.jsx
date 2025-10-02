import React from "react";
import { LuPin ,LuPinOff } from "react-icons/lu";
import { FaTrash } from 'react-icons/fa';

import "./NoteList.CSS"

const NotesList = ({ notes, setNotes }) => {

    const onTogglePin = (id) => {
        setNotes((prev) =>
            prev.map((note) =>
                note.id === id ? { ...note, pinned: !note.pinned } : note
            )
        );
    };
    const onDelete = (id) => {
        setNotes((prev) => prev.filter((note) => note.id !== id));
    };
    const pinnedNotes = notes.filter((note) => note.pinned);
    const otherNotes = notes.filter((note) => !note.pinned);




    return (
        <div className="notes-container">
            {/* Pinned Section */}
            {pinnedNotes.length > 0 && (
                <div className="notes-section">
                    <h2>Pinned</h2>
                    <div className="notes-grid">
                        {pinnedNotes.map((note) => (
                            <div key={note.id} className="note-card">
                                <h3>{note.title}</h3>
                                <p>{note.content}</p>
                                <button
                                    className="pin-btn"
                                    onClick={() => onTogglePin(note.id)}
                                >
                                    <LuPinOff/>
                                </button>
                                 <button
                                    className="delete-btn"
                                    onClick={() => onDelete(note.id)}
                                >
                                    <FaTrash style={{ color: 'red' }} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Other Notes Section */}
            {otherNotes.length > 0 && (
                <div className="notes-section">
                    <h2>Others</h2>
                    <div className="notes-grid">
                        {otherNotes.map((note) => (
                            <div key={note.id} className="note-card">
                                <h3>{note.title}</h3>
                                <p>{note.content}</p>
                                <button
                                    className="pin-btn"
                                    onClick={() => onTogglePin(note.id)}
                                >
                                    <LuPin/>
                                </button>
                                 <button
                                    className="delete-btn"
                                    onClick={() => onDelete(note.id)}
                                >
                                  <FaTrash style={{ color: 'red' }} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotesList;
