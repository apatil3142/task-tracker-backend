import { DataTypes } from 'sequelize';

const Task = (sequelize) => {
  return sequelize.define(
    'Task',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      taskName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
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
      tableName: 'tasks',
      timestamps: true,
    }
  );
};

export default Task;