import express from 'express';
import { createTask, getAllTasks, addTaskLogs, getAllTaskLogs } from '../controllers/task.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', authenticate, createTask);

router.get('/', authenticate, getAllTasks);

router.post('/add_task_log', authenticate, addTaskLogs)

router.get('/get_all_task_logs', authenticate, getAllTaskLogs)

export default router;