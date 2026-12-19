function TodoItem({
  task,
  toggleTask,
  deleteTask,
}) {
  return (
    <article
      className={`todo-item ${
        task.completed ? "completed" : ""
      }`}
    >

      <button
        className={`check-button ${
          task.completed ? "checked" : ""
        }`}
        onClick={() => toggleTask(task.id)}
        aria-label={
          task.completed
            ? "Mark task as incomplete"
            : "Mark task as complete"
        }
      >
        {task.completed ? "✓" : ""}
      </button>

      <div className="task-content">

        <span>
          {task.completed
            ? "COMPLETED"
            : "IN PROGRESS"}
        </span>

        <p>{task.text}</p>

      </div>

      <button
        className="delete-button"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>

    </article>
  );
}

export default TodoItem;