import { useEffect, useState } from "react";

import Header from "./components/Header";
import DigitalClock from "./components/DigitalClock";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("todoTheme") === "dark"
  );

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("todoTasks");

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [];
  });

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem(
      "todoTasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("todoTheme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  // Add new task
  const addTask = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: trimmedTask,
      completed: false,
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);

    setTask("");
  };

  // Check / Uncheck task
  const toggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  // Delete individual task
  const deleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter(
        (todo) => todo.id !== id
      )
    );
  };

  // Clear all tasks
  const clearAllTasks = () => {
    setTasks([]);
  };

  const completedTasks = tasks.filter(
    (todo) => todo.completed
  ).length;

  const activeTasks = tasks.length - completedTasks;

  return (
    <div className="app" data-theme={isDarkMode ? "dark" : "light"}>

      <Header
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode((darkMode) => !darkMode)}
      />

      <DigitalClock />

      <main className="todo-container">

        {/* Welcome Section */}

        <section className="welcome-section">
          <div>
            <span className="welcome-label">
              TODAY'S FOCUS
            </span>

            <h2>
              Get things done.
            </h2>

            <p>
              Organize your day, one task at a time.
            </p>
          </div>

          <div className="task-progress">
            <div className="progress-number">
              {completedTasks}/{tasks.length}
            </div>

            <span>completed</span>
          </div>
        </section>

        {/* Add Task */}

        <TodoForm
          task={task}
          setTask={setTask}
          addTask={addTask}
        />

        {/* Statistics */}

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon total-icon">
              ✓
            </div>

            <div>
              <span>Total Tasks</span>
              <strong>{tasks.length}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon active-icon">
              ○
            </div>

            <div>
              <span>Active</span>
              <strong>{activeTasks}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon completed-icon">
              ✓
            </div>

            <div>
              <span>Completed</span>
              <strong>{completedTasks}</strong>
            </div>
          </div>

        </section>

        {/* Task Header */}

        <div className="task-header">

          <div>
            <span className="section-label">
              YOUR TASKS
            </span>

            <h2>Todo List</h2>
          </div>

          {tasks.length > 0 && (
            <button
              className="clear-button"
              onClick={clearAllTasks}
            >
              Clear All
            </button>
          )}

        </div>

        {/* Todo List */}

        <TodoList
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />

      </main>

      <footer className="footer">
        <p>
          Built with React • Your tasks stay saved locally
        </p>
      </footer>

    </div>
  );
}

export default App;