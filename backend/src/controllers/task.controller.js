import Task from "../models/task.model.js";

const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;

    if (!title || !description || !dueDate) {
      return res.status(400).json({
        message: "title, description and due date are required",
      });
    }

    const newTask = new Task({
      title,
      description,
      dueDate,
      priority,
      userId: req.user._id, // comes from protectRoute
    });

    await newTask.save();
    res.status(201).json({ message: "Task created successfully", newTask });
  } catch (error) {
    console.error("Error creating task:", error.message);
    res
      .status(500)
      .json({ message: "Something went wrong while creating task" });
  }
};

const getTasks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default page 1
    const limit = parseInt(req.query.limit) || 5; // default 5 tasks per page
    const skip = (page - 1) * limit;

    // can put these 2 queries in promise.all
    const tasks = await Task.find({ userId: req.user._id })
      .sort({
        dueDate: 1,
      })
      .skip(skip)
      .limit(limit);
    const totalTasks = await Task.countDocuments({ userId: req.user._id });

    res.status(200).json({
      success: true,
      count: tasks.length,
      totalPages: Math.ceil(totalTasks / limit), // optional, this also requires an extra query
      currentPage: page,
      tasks,
    });
  } catch (error) {
    console.error("Error in getTasks:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findOne({
      _id: id,
      userId: req.user._id, // ensures user can only access their own tasks
    });

    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, task });
  } catch (error) {
    console.error("Error in getTaskById ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body; // { title, description, dueDate, completed, priority }

    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user._id }, // match task by id and owner
      updates,
      { new: true, runValidators: true } // return updated doc & validate
    );

    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, task });
  } catch (error) {
    console.error("Error in updateTask:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({
      _id: id,
      userId: req.user._id, // ensures user can only delete their own tasks
    });

    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, task });
  } catch (error) {
    console.error("Error in delete task ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export { createTask, getTasks, getTaskById, updateTask, deleteTask };
