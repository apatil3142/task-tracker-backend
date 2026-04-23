import { where } from "sequelize";
import db from "../models/index.js"

export const createTask = async (req, res) => {
  try {
    const task = await db.Task.create({...req.body, userId: req.user.id})
    res.status(200).json(task)
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const getAllTasks = async (req, res) => {
  try {
    const tasksList = await db.Task.findAll({
      where: {
        userId: req.user.id
      }
    })
    res.status(200).json(tasksList);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const addTaskLogs = async (req, res) => {
  try {
    const { date, taskIds } = req.body;
    if(!date || !taskIds){
      return res.status(400).json({message: "Invalid data"});
    }

    await db.TaskLog.create({
      date,
      taskIds,
      userId: req.user.id
    })
    res.status(200).json({message: "Task logs added successfully!"});
  } catch (error) {
    console.log("Error in addTaskLogs: ", error);
    res.status(500).json({message: "Something went wrong"});
  }
}

export const getAllTaskLogs = async (req, res) => {
  try {
    const taskLogs = await db.TaskLog.findAll({
      where: {
        userId: req.user.id
      }
    })

    res.status(200).json(taskLogs);
  } catch (error) {
    console.log("Error in getAllTaskLogs: ", error);
    res.status(500).json({message: "Something went wrong"});
  }
}