const router = require("express").Router();
const Task = require("../models/Task");

// ADD TASK
router.post("/add", async (req,res)=>{
  const task = new Task({
    title: req.body.title,
    userId: req.body.userId
  });

  await task.save();
  res.send("Task added");
});

// GET TASKS
router.get("/:userId", async (req,res)=>{
  const tasks = await Task.find({userId: req.params.userId});
  res.json(tasks);
});

// DELETE TASK
router.delete("/:id", async (req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.send("Task deleted");
});

module.exports = router;