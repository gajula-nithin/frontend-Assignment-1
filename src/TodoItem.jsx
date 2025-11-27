import { useState } from "react";

export default function TodoItem({ task, deleteTask, toggleComplete, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

 
  const saveEdit = () => {
    if (editedText.trim() === "") return;
    editTask(task.id, editedText);
    setIsEditing(false);
  };

  return (
    <li className="task-item">
      {isEditing ? (
        <>
          <input
            type="text"
            className="edit-input"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
          />
          <button className="save-btn" onClick={saveEdit}>
            Save
          </button>
        </>
      ) : (
        <>
          <span
            className={task.completed ? "completed" : ""}
            onClick={() => toggleComplete(task.id)}
          >
            {task.text}
          </span>

          <div className="btn-group">
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
