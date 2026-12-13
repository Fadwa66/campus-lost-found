import { DataTypes } from 'sequelize';
import connection from '../config/database.js';

const claimSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'pending' // 'pending', 'approved' or 'rejected'
  },
  itemId: {
    type: DataTypes.INTEGER // foreign key to items
  },
  userId: {
    type: DataTypes.INTEGER // the person who sent the claim
  }
};

const Claim = connection.define('claims', claimSchema, {
  timestamps: true,
  freezeTableName: true
});

export default Claim;