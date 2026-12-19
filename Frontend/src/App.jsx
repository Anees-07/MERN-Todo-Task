

import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import API from "./services/api";
import "./style.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Get tasks
  const fetchTasks = async () => {
    try {
      const response = await API.get("/");
      setTasks(response.data);
    } catch (error) {
      alert("Unable to load tasks. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update task
  const handleSubmit = async (taskData) => {
    try {
      if (editingTask) {
        await API.put(`/${editingTask._id}`, taskData);
        setEditingTask(null);
      } else {
        await API.post("/", taskData);
      }

      await fetchTasks();
    } catch (error) {
      alert("Unable to save task.");
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) {
      return;
    }

    try {
      await API.delete(`/${id}`);
      await fetchTasks();
    } catch (error) {
      alert("Unable to delete task.");
    }
  };

  // Complete or pending
  const handleToggle = async (task) => {
    try {
      await API.put(`/${task._id}`, {
        status:
          task.status === "Completed"
            ? "Pending"
            : "Completed"
      });

      await fetchTasks();
    } catch (error) {
      alert("Unable to update task.");
    }
  };

  // Task statistics
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.length - completed;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        filter === "All" || task.status === filter;

      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  return (
    <div>
      <Navbar />

      <main className="container">
        <section className="welcome">
          <h1>My Tasks</h1>
          <p>Organize your work and get things done!</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{pending}</h3>
            <p>Pending Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{completed}</h3>
            <p>Completed Tasks</p>
          </div>
        </section>

        <TaskForm
          onSubmit={handleSubmit}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        <section className="task-section">
          <div className="task-toolbar">
            <h2>Task List</h2>

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {loading ? (
            <p>Loading tasks...</p>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
