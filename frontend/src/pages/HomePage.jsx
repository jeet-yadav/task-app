import React, { useEffect } from "react";
import { useTaskStore } from "../store/useTaskStore";
import { authStore } from "../store/useAuthStore";
import { Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import SmallCard from "../components/SmallCard";

const HomePage = () => {
  const navigate = useNavigate();

  const { authUser, logOut } = authStore();
  const { tasks, fetchTasks, currentPage, totalPages } = useTaskStore();

  useEffect(() => {
    if (authUser) {
      fetchTasks(currentPage); // fetch first page
    }
  }, [authUser]);

  const handleNext = () => {
    if (currentPage < totalPages) {
      fetchTasks(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      fetchTasks(currentPage - 1);
    }
  };

  const handleLogout = () => {
    logOut();
    navigate("/login");
  };

  return (
    <div className="p-6 h-screen bg-zinc-900 text-zinc-300">
      <div className="flex">
        <Link
          to="/task/new"
          className="flex p-2 mr-2 gap-2 bg-amber-900 items center rounded-full mb-[20px] w-1/3 cursor-pointer"
        >
          <Plus /> Add new Task
        </Link>
        <button
          onClick={handleLogout}
          className="flex p-2 gap-2 bg-red-900 rounded-full mb-[20px] w-1/3 cursor-pointer"
        >
          Logot
        </button>
      </div>
      {/* Task List */}
      <div className="grid gap-4">
        {tasks.length > 0 ? (
          tasks.map((task) => <SmallCard task={task} />)
        ) : (
          <p className="text-gray-500">No tasks found.</p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-6 absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1} // if current page is 1 disable the button
          className="px-4 py-2 bg-[#867967] rounded-xl disabled:opacity-80 cursor-pointer"
        >
          Prev
        </button>
        <span className="px-4 py-2">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages} // if current page is equal to total pages disable the button
          className="px-4 py-2 bg-[#867967] rounded-xl disabled:opacity-80 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default HomePage;
