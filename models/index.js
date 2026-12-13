import connection from '../config/database.js';
import User from './User.js';
import Category from './Category.js';
import Item from './Item.js';
import Claim from './Claim.js';

// Associations (each belongsTo uses a foreignKey)
Item.belongsTo(User, { foreignKey: 'userId' });
Item.belongsTo(Category, { foreignKey: 'categoryId' });
Claim.belongsTo(Item, { foreignKey: 'itemId' });
Claim.belongsTo(User, { foreignKey: 'userId' });

// Creates the tables if they do not exist yet
const syncDatabase = () => {
  return connection.sync();
};

export { connection, User, Category, Item, Claim, syncDatabase };