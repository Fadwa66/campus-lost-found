import { DataTypes } from 'sequelize';
import connection from '../config/database.js';

const userSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  email: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: {
      args: true,
      msg: 'Email address already in use!'
    }
  },
  password: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  role: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'user'
  }
};

const User = connection.define('users', userSchema, {
  timestamps: true,
  freezeTableName: true
});

export default User;