import { useState, useEffect } from "react";
import axios from "axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [msg, setMsg] = useState("");

  // Load tasks on page load
  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    try {
      const res = await axios.get("http://localhost:5000/tasks");
      setTasks(res.data);
    } catch (err) {
      setMsg("Failed to load tasks");
    }
  }

  async function addTask(e) {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const res = await axios.post("http://localhost:5000/tasks", {
        text: newTask,
      });

      setTasks([...tasks, res.data]);
      setNewTask("");
    } catch (err) {
      setMsg("Failed to add task");
    }
  }

  async function deleteTask(id) {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      setMsg("Failed to delete task");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task Dashboard</h2>

      <form onSubmit={addTask}>
        <input
          placeholder="Enter a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit" style={{ marginLeft: 10 }}>
          Add Task
        </button>
      </form>

      <p>{msg}</p>

      <ul style={{ marginTop: 20 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: 10 }}>
            {task.text}
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: 15, color: "red" }}
            >
              delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
