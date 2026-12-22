const Task = require('../models/taskModel');

// Create Task
exports.createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Get All Tasks with Filtering, Search, Sorting and Pagination
exports.getTasks = async (req, res, next) => {
    try {
        const {
            status,
            priority,
            category,
            search,
            sortBy,
            page = 1,
            limit = 5
        } = req.query;

        // Validate pagination
        const currentPage = Number(page);
        const pageLimit = Number(limit);

        if (
            !Number.isInteger(currentPage) ||
            !Number.isInteger(pageLimit) ||
            currentPage < 1 ||
            pageLimit < 1 ||
            pageLimit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: 'Page must be positive and limit must be between 1 and 100'
            });
        }

        // Filters
        const filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;
        if (category) filter.category = category;

        if (search) {
            filter.title = {
                $regex: search,
                $options: 'i'
            };
        }

        // Sorting
        const sortOptions = {};

        if (sortBy === 'dueDate') {
            sortOptions.dueDate = 1;
        } else {
            sortOptions.createdAt = -1;
        }

        // Pagination
        const skip = (currentPage - 1) * pageLimit;

        const tasks = await Task.find(filter)
            .sort(sortOptions)
            .skip(skip)
            .limit(pageLimit);

        const totalTasks = await Task.countDocuments(filter);

        // Response
        res.status(200).json({
            success: true,
            count: tasks.length,
            totalTasks,
            currentPage,
            totalPages: Math.ceil(totalTasks / pageLimit),
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// Get Single Task
exports.getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// Update Task
exports.updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// Delete Task
exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};

// Task Statistics
exports.getTaskStats = async (req, res, next) => {
    try {
        const totalTasks = await Task.countDocuments();

        const pendingTasks = await Task.countDocuments({
            status: 'Pending'
        });

        const inProgressTasks = await Task.countDocuments({
            status: 'In Progress'
        });

        const completedTasks = await Task.countDocuments({
            status: 'Completed'
        });

        const overdueTasks = await Task.countDocuments({
            dueDate: { $lt: new Date() },
            status: { $ne: 'Completed' }
        });

        res.status(200).json({
            success: true,
            data: {
                totalTasks,
                pendingTasks,
                inProgressTasks,
                completedTasks,
                overdueTasks
            }
        });

    } catch (error) {
        next(error);
    }
};
