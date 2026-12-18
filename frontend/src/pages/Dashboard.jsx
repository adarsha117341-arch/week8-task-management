
import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const taskData = { title, description, dueDate: dueDate || null };

    try {
      if (editingId) {
        const response = await api.patch(`/tasks/${editingId}`, taskData);
        setTasks((current) =>
          current.map((task) =>
            task._id === editingId ? response.data.task || response.data : task
          )
        );
        setNotice("Task updated successfully.");
      } else {
        const response = await api.post("/tasks", taskData);
        const newTask = response.data.task || response.data;
        setTasks((current) => [newTask, ...current]);
        setNotice("Task created successfully.");
      }

      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  const editTask = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
    setError("");
    setNotice("");
  };

  const toggleTask = async (task) => {
    try {
      const response = await api.patch(`/tasks/${task._id}`, {
        isCompleted: !task.isCompleted,
      });

      const updatedTask = response.data.task || response.data;

      setTasks((current) =>
        current.map((item) =>
          item._id === task._id ? updatedTask : item
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setTasks((current) => current.filter((task) => task._id !== id));
      setNotice("Task deleted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Task Management</h1>
          <p>Welcome, {user?.name || "User"}</p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      {error && <div className="notice error">{error}</div>}
      {notice && <div className="notice success">{notice}</div>}

      <form className="task-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Task" : "Create a New Task"}</h2>

        <label>Task Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        />

        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : editingId ? "Update Task" : "Add Task"}
        </button>

        {editingId && (
          <button type="button" className="secondary" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <section className="task-list">
        <h2>Your Tasks ({tasks.length})</h2>

        {loading ? (
          <div className="skeleton">Loading your tasks...</div>
        ) : tasks.length === 0 ? (
          <p>No tasks yet. Create your first task above.</p>
        ) : (
          tasks.map((task) => (
            <article className="task-card" key={task._id}>
              <div>
                <h3 className={task.isCompleted ? "completed" : ""}>
                  {task.title}
                </h3>
                <p>{task.description}</p>
                <small>
                  Due: {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : "Not set"}
                </small>
              </div>

              <label className="completion">
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={() => toggleTask(task)}
                />
                Completed
              </label>

              <div className="task-actions">
                <button onClick={() => editTask(task)}>Edit</button>
                <button className="danger" onClick={() => deleteTask(task._id)}>
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default Dashboard;
