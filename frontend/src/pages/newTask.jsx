import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { useTaskStore } from "../store/useTaskStore";

const newTask = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "",
    dueDate: "",
  });

  const { createTask } = useTaskStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    createTask(formData);
  };

  return (
    <div className="h-screen bg-zinc-900 p-4">
      <Link to="/" className="cursor-pointer text-amber-400">
        <ArrowLeft />
      </Link>
      <form onSubmit={handleSubmit} className="flex flex-col items-center ">
        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full p-2 mb-4 rounded bg-zinc-800 text-white"
        />
        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full mb-4 p-2 rounded bg-zinc-800 text-white"
        />
        <input
          type="date"
          value={formData.dueDate ? formData.dueDate.split("T")[0] : ""}
          onChange={(e) =>
            setFormData({ ...formData, dueDate: e.target.value })
          }
          className="w-full mb-4 p-2 rounded bg-zinc-800 text-white cursor-pointer"
        />
        <select
          value={formData.priority}
          onChange={(e) =>
            setFormData({ ...formData, priority: e.target.value })
          }
          className="w-full mb-4 cursor-pointer  p-2 rounded bg-zinc-800 text-white outline-none"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button
          type="submit"
          className="bg-green-700 w-1/3 hover:bg-green-800 p-2 rounded-full cursor-pointer text-white "
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default newTask;
