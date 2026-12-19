import TodoItem from "./TodoItem";

function TodoList({
  tasks,
  toggleTask,
  deleteTask,
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">

        <div className="empty-icon">
          ✓
        </div>

        <h3>
          You're all caught up!
        </h3>

        <p>
          Add a new task above to start your day.
        </p>

      </div>
    );
  }

  return (
    <div className="todo-list">

      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}

    </div>
  );
}

export default TodoList;