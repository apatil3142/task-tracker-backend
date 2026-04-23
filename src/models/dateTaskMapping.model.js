import { DataTypes } from 'sequelize';

const TaskLogs = (sequelize) => {
  return sequelize.define(
    'TaskLogs',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      taskIds: {
        type: DataTypes.ARRAY(DataTypes.UUID),
        allowNull: false,
      },
      userId: {
        type: DataTypes.UUID,
        references: {
          model: 'users', // Name of the referenced table in the DB
          key: 'id', // Name of the referenced column
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      }
    },
    {
      tableName: 'task_logs',
      timestamps: true,
    }
  );
};

export default TaskLogs;