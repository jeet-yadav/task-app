import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useTaskStore } from "../store/useTaskStore";
import { ArrowLeft } from "lucide-react";

const TaskPage = () => {
  const navigate = useNavigate();

  const { id } = useParams();
  const {
    singleTask,
    fetchSingleTask,
    updateTask,
    toggleCompleted,
    deleteTask,
    fetchTasks,
  } = useTaskStore();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "",
  });

  // fetch and set form data when task loads
  useEffect(() => {
    fetchSingleTask(id);
  }, []);

  // this useEffect is optional
  useEffect(() => {
    if (singleTask) {
      setFormData({
        title: singleTask.title || "",
        description: singleTask.description || "",
        priority: singleTask.priority || "low",
      });
    }
  }, [singleTask]);

  // handle full update
  const handleUpdate = () => {
    updateTask(id, formData);
  };

  // optional : updating completed field seprately
  const handleStatusChange = () => {
    toggleCompleted(id);
  };

  const removeTask = () => {
    deleteTask(id);
    fetchTasks(); // upadte task list, after task is deleted
    navigate("/");
  };

  return (
    <div className="h-screen bg-zinc-900 p-4 flex flex-col gap-4 text-white">
      {/* Task Info */}
      <div className="h-1/2 bg-zinc-700 rounded-xl p-3 shadow-lg">
        <Link to="/" className="cursor-pointer">
          <ArrowLeft />
        </Link>
        <h2 className="text-lg font-semibold">Title : {singleTask?.title}</h2>
        <p className="text-sm text-gray-300">
          Due:{" "}
          {singleTask?.dueDate
            ? new Date(singleTask.dueDate).toLocaleDateString()
            : "N/A"}
        </p>
        <p className="mt-2">Description : {singleTask?.description}</p>
        <div className="mt-2 flex items-center gap-3">
          <span
            className={`inline-block px-3 py-1 text-sm rounded font-semibold ${
              singleTask?.completed
                ? "bg-green-200 text-black"
                : "bg-red-400 text-black"
            }`}
          >
            {singleTask?.completed ? "Completed" : "Pending"}
          </span>
        </div>
        <div className="mt-1">{singleTask?.priority} priority</div>
      </div>

      {/* Update Section */}
      <div className="h-1/2 bg-zinc-700 rounded-xl p-4 flex flex-col gap-3 shadow-lg">
        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full p-2 rounded bg-zinc-800 text-white"
        />

        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full p-2 rounded bg-zinc-800 text-white"
        />

        <select
          value={formData.priority}
          onChange={(e) =>
            setFormData({ ...formData, priority: e.target.value })
          }
          className="w-full cursor-pointer  p-2 rounded bg-zinc-800 text-white outline-none"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {singleTask?.completed ? (
          <p className="mt-2 text-green-400 font-semibold">
            TASK HAS ALREADY BEEN COMPLETED
          </p>
        ) : (
          <label className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              checked={false} // since it's not completed yet
              onChange={handleStatusChange} // your separate function
              className="w-4 h-4"
            />
            TASK COMPLETED
          </label>
        )}

        <div className="gap-2 mt-2 flex">
          <button
            onClick={handleUpdate}
            className="bg-green-700 w-1/3 hover:bg-green-800 p-2 rounded-full cursor-pointer text-white "
          >
            Update Task
          </button>
          <button
            onClick={() => {
              removeTask();
            }}
            className="bg-[#E4004B] w-1/3 hover:bg-[#9b0d3c] p-2 rounded-full cursor-pointer text-white "
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskPage;
