import sequelize from '../config/db.js';
import TaskLogs from './dateTaskMapping.model.js';
import RefreshToken from './refreshToken.model.js';
import Task from './task.model.js';
import User from './user.model.js';

const db = {};

db.sequelize = sequelize;
db.User = User(sequelize);
db.Task = Task(sequelize);
db.Refresh = RefreshToken(sequelize);
db.TaskLog = TaskLogs(sequelize);

export default db;

// 8dccc831-6f5b-41d4-9bec-7ca2afbf9e65