import React, { useState } from "react";
import "./NoteInput.css";

const NoteInput = ({ notes, setNotes, setIsOnAdded }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState({ id: "", title: "", content: "", pinned: false });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.title.trim() || inputValue.content.trim()) {
      setNotes([
        ...notes,
        {
          ...inputValue,
          id: Date.now(),
          pinned: false,
        },
      ]);
      setInputValue({ id: "", title: "", content: "", pinned: false });
      setIsExpanded(false);
      setIsOnAdded(false);
    }
  };

  return (
    <div className="note-input">
      <form onSubmit={handleSubmit} className="note-form">
        {isExpanded && (
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={inputValue.title}
            onChange={handleChange}
            className="note-title"
          />
        )}
        <textarea
          name="content"
          placeholder="Take a note..."
          value={inputValue.content}
          onChange={handleChange}
          onClick={() => setIsExpanded(true)}
          rows={isExpanded ? 3 : 1}
          className="note-content"
        />
        {isExpanded && (
          <button type="submit" className="add-btn">
            Add
          </button>
        )}
      </form>
    </div>
  );
};

export default NoteInput;