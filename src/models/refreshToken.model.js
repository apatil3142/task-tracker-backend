import { DataTypes } from 'sequelize';

const RefreshToken = (sequelize) => {
  return sequelize.define(
    'RefreshToken',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      tokenHash: {
        type: DataTypes.STRING,
        allowNull: false
      },
      revoked: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      expiresAt: {
        type: DataTypes.DATE,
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
      tableName: 'refresh_token',
      timestamps: true,
    }
  );
};

export default RefreshToken;