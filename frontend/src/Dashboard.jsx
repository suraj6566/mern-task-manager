import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      setError(err.response?.data?.msg || "Could not load tasks");
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter a task");
      return;
    }

    try {
      await api.post("/tasks", { title });
      setTitle("");
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.msg || "Could not add task");
    }
  };

  const startEdit = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
  };

  const updateTask = async (id) => {
    setError("");
    console.log(id);

    if (!editTitle.trim()) {
      setError("Task title cannot be empty");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/tasks/${id}`,
        { title: editTitle },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setEditId("");
      setEditTitle("");
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.msg || "Could not update task");
    }
  };

  const toggleTask = async (task) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/tasks/${task._id}`,
        { completed: !task.completed },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      loadTasks();
    } catch (err) {
      setError(err.response?.data?.msg || "Could not update task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.msg || "Could not delete task");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="page">
      <div className="dashboard">
        <div className="top-bar">
          <h2>My Tasks</h2>
          <button className="secondary" onClick={logout}>Logout</button>
        </div>

        <form className="task-form" onSubmit={addTask}>
          <input
            placeholder="Add a new task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        <div className="task-list">
          {tasks.length === 0 && <p className="empty">No tasks yet.</p>}

          {tasks.map((task) => (
            <div className="task-item" key={task._id}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />

              {editId === task._id ? (
                <input
                  className="edit-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              ) : (
                <span className={task.completed ? "done" : ""}>{task.title}</span>
              )}

              <div className="task-actions">
                {editId === task._id ? (
                  <>
                    <button onClick={() => updateTask(task._id)}>Save</button>
                    <button className="secondary" onClick={() => setEditId("")}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="secondary" onClick={() => startEdit(task)}>Edit</button>
                    <button className="danger" onClick={() => deleteTask(task._id)}>Delete</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
