import { DataTypes } from 'sequelize';
import connection from '../config/database.js';

const itemSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: {
      args: false,
      msg: 'Title is required'
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.TEXT,
    allowNull: false // 'lost' or 'found'
  },
  location: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  status: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'open' 
  },
  userId: {
    type: DataTypes.INTEGER // the reporter (foreign key to users)
  },
  categoryId: {
    type: DataTypes.INTEGER // foreign key to categories
  }
};

const Item = connection.define('items', itemSchema, {
  timestamps: true,
  freezeTableName: true
});

export default Item;