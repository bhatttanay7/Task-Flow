function TodoForm({
  task,
  setTask,
  addTask,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();

    addTask();
  };

  return (
    <form
      className="todo-form"
      onSubmit={handleSubmit}
    >

      <div className="input-wrapper">

        <span className="input-icon">
          +
        </span>

        <input
          type="text"
          value={task}
          placeholder="What needs to be done?"
          onChange={(event) =>
            setTask(event.target.value)
          }
        />

      </div>

      <button type="submit">
        Add Task
      </button>

    </form>
  );
}

export default TodoForm;