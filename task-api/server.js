let tasks = [];

//Create a getNextId() function that returns incrementing IDs

const getNextId = () => {
    if (tasks.length === 0) {
        return 1;
    }
    else {
        const lastId = tasks[tasks.length - 1].id;
        return lastId + 1;
    }
}

const createTask = ({ title, description, status = "pending", priority }) => {
    const time = new Date();

    const newTask =
    {
        id: getNextId(),
        title,
        description,
        status,
        priority,
        createdAt: time.toISOString()
    };

    tasks.push(newTask)

    //console.log(tasks);

    return newTask;
}

const getAllTask = () => {
    return tasks;
}

const findTaskById = (id) => {
    let findTask = tasks.find(task => task.id === id);
    if (findTask)
        return findTask;
    else return null;
}

const task1 = createTask({
    title: "Learn Express.js",
    description: "Complete the Express.js tutorial",
    priority: "high",
});

const task2 = createTask({
    title: "Build API",
    description: "Create a REST API",
    priority: "medium",
});

//part 1
//console.log(task1);
//console.log(task2);
//console.log(getAllTask());
//console.log(findTaskById(2));

//part 2

// Use arrow functions
const getActiveTaskTitles = () => {
    // Use filter and map with arrow functions
    const activeTasks = tasks.filter((task) => task.status === "pending");
    return activeTasks.map((task) => task.title);
};


// Use destructuring and spread operator
const updateTask = (id, updates) => {
    //const task = findTaskById(id);
    const taskIndex = tasks.findIndex(task => task.id === id);
    //console.log(taskIndex);

    if (taskIndex === -1) return null;
    // Use spread operator to merge

    tasks[taskIndex] = { ...tasks[taskIndex], ...updates }
    return tasks[taskIndex];
};


const getTaskSummary = (id) => {
    const task = findTaskById(id);
    if (!task) return null;

    const { title, status, priority } = task;

    return `Task ${id}: ${title} | Status: ${status} | Priority: ${priority}`;
};

const filterTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);

};

console.log(updateTask(2,
    {
        description: "New description",
        priority: "high",
        status: "completed"
    }));

console.log("-----------------------------------");
createTask({ title: "Task 1", description: "First task", priority: "high" });
createTask({ title: "Task 2", description: "Second task", priority: "low" });
console.log(getActiveTaskTitles());
// Expected Output: ["Task 1", "Task 2"]
console.log("-----------------------------------");
console.log(getTaskSummary(1));
// Expected Output: "Task: Task 1 | Status: pending | Priority: high -- Professor , in my activity, I used the same array, and the last two new tasks are in positions 3 and 4.
console.log(getTaskSummary(3));
//Filter status : pending
console.log("-----------------------------------");
console.log("Filter status completed:");
console.log(filterTasksByStatus("completed"));

// PART D:
const express = require("express");
const app = express();
app.use(express.json());

app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    try {
        const task = findTaskById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `error: ${error}`
        });
    }
}
);

app.get("/tasks", (req, res) => {
    const { status } = req.query;

    let allTasks = tasks;

    if (status) {
        allTasks = allTasks.filter(item => item.status === status);
    }

    res.status(200).json({
        success: true,
        count: allTasks.length,
        data: allTasks
    });
});


app.post("/tasks", (req, res) => {
    const { title, description, priority, status = "pending" } = req.body;
    const time = new Date();

    if (!title || !description || !priority) {
        return res.status(400).json({
            success: false,
            message: "Title and description are required"
        });
    }

    const newTask =
    {
        id: getNextId(),
        title,
        description,
        status,
        priority,
        createdAt: time.toISOString()
    };

    tasks.push(newTask);
    res.status(201).json(
        {
            success: true,
            data: newTask
        }
    );
});

app.put("/tasks/:id", (req, res) => {
    const idParam = Number(req.params.id);
    const body = req.body;

    if (isNaN(idParam)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const index = tasks.findIndex(item => item.id === idParam);

    if (index === -1) {
        return res.status(404).json(
            {
                success: false,
                message: "Task not found"
            }
        );
    }

    const updTask =
    {
        ...tasks[index],
        ...body,
        id: idParam
    }

    tasks[index] = updTask;

    res.status(200).json(
        {
            success: true,
            data: updTask
        }
    );
});

app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const index = tasks.findIndex((item) => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.status(200).json(
        {
            success: true,
            message: "Task deleted successfully"
        }
    );

});


app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});