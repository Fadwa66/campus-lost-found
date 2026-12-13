import { DataTypes } from 'sequelize';
import connection from '../config/database.js';

const categorySchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: true
  }
};

const Category = connection.define('categories', categorySchema, {
  timestamps: false,
  freezeTableName: true
});

export default Category;