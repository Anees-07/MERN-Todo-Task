
function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks found!</h3>
        <p>Add your first task to get started.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          <div className="task-content">
            <div className="task-heading">
              <input
                type="checkbox"
                checked={task.status === "Completed"}
                onChange={() => onToggle(task)}
              />

              <h3 className={
                task.status === "Completed" ? "completed" : ""
              }>
                {task.title}
              </h3>
            </div>

            <p>{task.description}</p>

            <div className="task-meta">
              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>

              <span className="status">
                {task.status}
              </span>

              {task.dueDate && (
                <span>
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>

          <div className="task-actions">
            <button onClick={() => onEdit(task)}>Edit</button>

            <button
              className="delete-btn"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
