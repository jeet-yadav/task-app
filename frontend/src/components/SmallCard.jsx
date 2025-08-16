import React from "react";
import { Link } from "react-router-dom";

const SmallCard = ({ task }) => {
  return (
    <div>
      <Link to={`/task/${task._id}`}>
        <div
          key={task._id}
          className={`bg-[#252121] hover:bg-[#3f3939] p-4 shadow rounded-2xl cursor-pointer border-4
                        ${
                          task.priority === "high"
                            ? "border-red-600 shadow-md shadow-red-700"
                            : ""
                        }
                        ${
                          task.priority === "medium"
                            ? "border-yellow-600 shadow-md shadow-yellow-700"
                            : ""
                        }
                        ${
                          task.priority === "low"
                            ? "border-green-600 shadow-md shadow-green-700"
                            : ""
                        }
                      `}
        >
          <h2 className="text-lg">{task.title}</h2>
          <p className="text-sm text-gray-500">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </p>
          <p className="mt-2">{task.description}</p>
          <div className="flex items-center justify-between">
            <span
              className={`inline-block mt-2 px-3 py-1 text-sm rounded font-semibold ${
                task.completed
                  ? "bg-green-200 text-black"
                  : "bg-red-400 text-black"
              }`}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>
            <div>{task.priority} priority</div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default SmallCard;
